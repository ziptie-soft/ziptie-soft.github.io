// Reveals details for people while keeping them out of the HTML that spam
// and data harvesters scrape. The e-mail is stored as reversed strings in data
// attributes. Legal details live in the pixels of a PNG (src/routes/entity.png):
// elements carry `data-reveal` templates such as "{street}, {city}" that are
// filled from the decoded image. The PNG bytes are parsed here rather than
// drawn on a canvas, so colour management and anti-fingerprinting noise on
// canvas reads can't corrupt the data.
(() => {
  const script = document.currentScript;
  const reverse = (s) => [...s].reverse().join('');
  for (const el of document.querySelectorAll('a[data-email-u][data-email-d]')) {
    const address = `${reverse(el.dataset.emailU)}@${reverse(el.dataset.emailD)}`;
    el.href = `mailto:${address}`;
    el.textContent = address;
    el.removeAttribute('rel');
  }

  const targets = document.querySelectorAll('[data-reveal]');
  if (targets.length === 0 || !script?.dataset.details) return;

  // 8-bit grayscale, filter type 0 on every row: inflate the IDAT data and
  // drop each row's filter byte; the first 4 bytes are the payload length.
  const decode = async (buf) => {
    const view = new DataView(buf);
    const width = view.getUint32(16);
    const parts = [];
    for (let at = 8; at < buf.byteLength; ) {
      const len = view.getUint32(at);
      const type = String.fromCharCode(...new Uint8Array(buf, at + 4, 4));
      if (type === 'IDAT') parts.push(new Uint8Array(buf, at + 8, len));
      at += len + 12;
    }
    const stream = new Blob(parts)
      .stream()
      .pipeThrough(new DecompressionStream('deflate'));
    const raw = new Uint8Array(await new Response(stream).arrayBuffer());
    const pixels = new Uint8Array((raw.length / (width + 1)) * width);
    for (let y = 0; y * (width + 1) < raw.length; y++) {
      const row = y * (width + 1) + 1;
      pixels.set(raw.subarray(row, row + width), y * width);
    }
    const size = new DataView(pixels.buffer).getUint32(0);
    return JSON.parse(new TextDecoder().decode(pixels.subarray(4, 4 + size)));
  };

  fetch(script.dataset.details)
    .then((res) => (res.ok ? res.arrayBuffer() : Promise.reject(res.status)))
    .then(decode)
    .then((details) => {
      for (const el of targets) {
        el.textContent = el.dataset.reveal.replace(
          /\{(\w+)\}/g,
          (m, key) => details[key] ?? m,
        );
      }
    })
    .catch(() => {});
})();
