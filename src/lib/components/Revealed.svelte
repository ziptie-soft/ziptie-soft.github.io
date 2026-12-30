<script lang="ts">
  /**
   * `template` holds `{field}` placeholders that static/reveal.js fills from
   * the PNG-encoded legal details; crawlers that skip JS see only `fallback`.
   */
  let { template, fallback }: { template: string; fallback: string } = $props();
</script>

<span data-reveal={template} data-nosnippet>{fallback}</span>
