// Render ```vegalite fences (pymdownx.superfences wraps them in <pre class="vegalite">) with vega-embed.
// As with the old mkdocs-charts-plugin, data URLs in a spec are relative to the site root.
document$.subscribe(() => {
  const dark = document.body.getAttribute("data-md-color-scheme") === "slate";
  for (const block of document.querySelectorAll("pre.vegalite")) {
    const chart = document.createElement("div");
    chart.className = "vegalite-chart";
    chart.style.width = "100%";
    block.replaceWith(chart);
    vegaEmbed(chart, JSON.parse(block.textContent), {
      actions: false,
      loader: vega.loader({ baseURL: "/" }),
      ...(dark && { theme: "dark" }),
    });
  }
});
