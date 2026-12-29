---
template: site.html
title: TimVink.nl
social:
  cards_layout_options:
    title: Personal website Tim Vink
description: Tim Vink writes about machine learning, AI and the tools he builds.
---

<section class="hero">
  <canvas id="hero-canvas" aria-hidden="true"></canvas>
  <h1>Tim Vink</h1>
  <p class="lead">Machine learning and AI. I build ML teams and platforms, open source tools, and write about what I learn along the way.</p>
  <div class="profiles">
    <a href="https://github.com/timvink" title="GitHub"><svg class="icon"><use href="/assets/site/icons.svg#github"/></svg></a>
    <a href="https://nl.linkedin.com/in/timvink" title="LinkedIn"><svg class="icon"><use href="/assets/site/icons.svg#linkedin"/></svg></a>
    <a href="https://x.com/timvink" title="X"><svg class="icon"><use href="/assets/site/icons.svg#x"/></svg></a>
    <a href="/feed_rss_created.xml" title="RSS feed"><svg class="icon"><use href="/assets/site/icons.svg#rss"/></svg></a>
  </div>
</section>

<section>
  <div class="section-title"><h2>Writing</h2><a href="/blog/">All posts →</a></div>

--8<-- "overrides/partials/post-list.html"

</section>

<section>
  <div class="section-title"><h2>Newsletter</h2></div>

--8<-- "overrides/partials/newsletter-form.html"

</section>

<section>
  <div class="section-title"><h2>Open source</h2><a href="/about/#open-source-projects">More →</a></div>
  <div class="cards">
    <a class="card" href="https://github.com/timvink/mkdocs-git-revision-date-localized-plugin">
      <span class="tag">Docs tooling</span>
      <h3>git-revision-date-localized</h3>
      <p>Show when each page of a documentation site was last updated, from git.</p>
      <img class="off-glb" src="https://img.shields.io/pypi/dm/mkdocs-git-revision-date-localized-plugin" alt="Monthly downloads" loading="lazy">
    </a>
    <a class="card" href="https://github.com/ing-bank/probatus">
      <span class="tag">Machine learning</span>
      <h3>probatus</h3>
      <p>Feature elimination with SHAP (RFECV with SHAP) for binary classifiers.</p>
      <img class="off-glb" src="https://img.shields.io/pypi/dm/probatus" alt="Monthly downloads" loading="lazy">
    </a>
    <a class="card" href="https://github.com/timvink/sudoku-solver">
      <span class="tag">Tooling</span>
      <h3>sudoku-solver</h3>
      <p>Find the easiest technique for the next move in a sudoku.</p>
      <img class="off-glb" src="https://img.shields.io/pypi/dm/sudoku-solver-tim" alt="Monthly downloads" loading="lazy">
    </a>
  </div>
</section>

<section>
  <div class="section-title"><h2>Elsewhere</h2></div>
  <div class="cards">
    <a class="card" href="https://tools.timvink.nl/">
      <span class="tag">Tools</span>
      <h3>tools.timvink.nl</h3>
      <p>A collection of small, standalone HTML tools.</p>
    </a>
    <a class="card" href="https://whitepill.nl">
      <span class="tag">AI</span>
      <h3>whitepill.nl</h3>
      <p>The full power of AI for small companies with ambition.</p>
    </a>
    <a class="card" href="https://www.gethumandesign.com">
      <span class="tag">Product</span>
      <h3>gethumandesign.com</h3>
      <p>A brand of my company, Vink Data en AI B.V.</p>
    </a>
  </div>
</section>

<script type="module" src="/assets/site/hero.js"></script>
