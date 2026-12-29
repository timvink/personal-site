// Render ```vegalite fences (pymdownx.superfences wraps them in <pre class="vegalite">) with vega-embed.
document$.subscribe(() => {
  for (const block of document.querySelectorAll("pre.vegalite")) {
    const chart = document.createElement("div");
    chart.className = "vegalite-chart";
    block.replaceWith(chart);
    vegaEmbed(chart, JSON.parse(block.textContent), { actions: false });
  }
});
