# A bare `make` serves the site; it must never rebuild the committed notebook bundle.
.DEFAULT_GOAL := serve

.PHONY: build_assets build serve

build_assets:
	echo "y" | uv run marimo export html-wasm --mode edit notebooks/sudoku_solver_example.py -o docs/assets/sudoku_solver_notebook

serve:
	uv run python scripts/post_list.py
	uv run zensical serve

# What CI runs: build the site, then check that no public URL, anchor, redirect or feed date was lost.
build:
	uv run python scripts/post_list.py
	rm -rf site  # zensical serve writes drafts here too
	uv run zensical build --strict
	gzip -9nkf site/sitemap.xml
	uv run python scripts/url_manifest.py check site
