import { crc32, deflateSync } from 'node:zlib';

const SIGNATURE = Uint8Array.of(0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a);

function chunk(type: string, data: Uint8Array): Buffer {
  const head = Buffer.alloc(8);
  head.writeUInt32BE(data.length, 0);
  head.write(type, 4, 'latin1');
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(Buffer.concat([head.subarray(4), data])), 0);
  return Buffer.concat([head, data, crc]);
}

/**
 * Lossless PNG whose pixels are `bytes`: 8-bit grayscale, one byte per pixel,
 * prefixed by the payload length (uint32 BE), zero-padded to full rows. Every
 * row uses filter type 0, so a decoder only inflates IDAT and drops the
 * leading filter byte of each row (static/reveal.js).
 */
export function bytesToPng(
  bytes: Uint8Array,
  width = 32,
): Uint8Array<ArrayBuffer> {
  const payload = Buffer.alloc(4 + bytes.length);
  payload.writeUInt32BE(bytes.length, 0);
  payload.set(bytes, 4);
  const height = Math.ceil(payload.length / width);
  const raw = Buffer.alloc(height * (width + 1));
  for (let y = 0; y < height; y++) {
    payload.copy(raw, y * (width + 1) + 1, y * width, (y + 1) * width);
  }
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 0; // grayscale; compression, filter and interlace bytes stay 0
  const png = Buffer.concat([
    SIGNATURE,
    chunk('IHDR', ihdr),
    chunk('IDAT', deflateSync(raw, { level: 9 })),
    chunk('IEND', new Uint8Array()),
  ]);
  return new Uint8Array(png);
}
