# RG Project — GitHub Pages version

https://remgrowing.github.io/RG-Homepage-GitPages/

This folder is a static conversion of the supplied `rg-homepage` PHP site. It keeps the existing layout, styles, motion effects, works/tools content, gallery, Perspective Remaker, and RG-SingingAI page. GitHub Pages serves the files directly; it does not run PHP.

## Edit site content

Edit these UTF-8 JSON files and commit the changes:

- `data/works.json` — project cards. Each item has `image`, `title`, `tags`, `description`, and `url`.
- `data/tools.json` — tool cards, using the same fields.
- `data/gallery.json` — an array of image filenames for the home gallery. String entries are recommended; the old `{ "image": "..." }` form is also accepted.

Put every referenced image in `assets/images/`. Use only the filename in the JSON `image` field, for example `"RG-isoAnalyzer-logo.jpeg"`. For a project or tool on this site, give `url` as a path from the site root with no leading slash, such as `"works-pages/RG-SingingAI/index.html"`. External `https://` links are supported. Leave `url` empty for a card without a link.

The home page shows up to three projects and tools; `works.html` and `tools.html` show the full lists. The home gallery order is shuffled in the browser when the page loads. JSON is public along with the site, so do not put secrets or private data in it.

## Preview locally

The pages fetch JSON, so open them through a local web server rather than double-clicking the HTML file. From this folder, run `python -m http.server 8000` and visit `http://localhost:8000/`. Stop the server with Ctrl+C.

## Publish with GitHub Pages

1. Put the contents of this folder at the root of a GitHub repository and push the commit.
2. On GitHub, open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, select the branch you pushed (usually `main`) and **/(root)**, then save.
4. Wait for the Pages deployment to finish. The published site URL appears on that settings page.

All local site links and asset references are relative, so this works both at a custom domain root and at the usual `https://username.github.io/repository/` project-site path.

## Static-site limits

- There is no PHP runtime, private dataset, server-side image proxy, or server-side content editor. Images and JSON are public static files.
- Editing content means changing JSON and image files in the repository, then pushing a commit. GitHub Pages publishes that version.
- Perspective Remaker processes the chosen image in the browser and downloads the result; it does not upload images.
- The original archive included a PHP server log and deployment notes. They are intentionally not part of the published site.

## Converted structure

```text
index.html                 Home
works.html                 All projects
tools.html                 All tools
data/                      Public JSON content
assets/css, assets/js      Site styles and scripts
assets/images              Site and gallery images
tools/                     Perspective Remaker
works-pages/               RG-SingingAI project page
```
