# Ish Singh, product designer

My portfolio, at [ishsingh.co](https://ishsingh.co/). Plain HTML, CSS and JavaScript, with no build step and nothing to install.

## Look at it locally

```sh
python3 -m http.server 8000
```

Then open http://localhost:8000. Opening `index.html` with a double-click won't work, because the projects load as separate pages.

## Folders

| Path | What it is |
| --- | --- |
| `index.html` | The stamp, My Works, Gallery and Me |
| `work/` | One page for each project |
| `demo/` | Working prototypes, loaded only when opened |
| `css/`, `js/` | `site` is for the home page, `engine` is shared by all projects, the rest belong to one project |
| `assets/` | Pictures, clips, fonts and the CV |

## Hosting

Any static host, serving this folder as it is. All paths are relative. A link to a project looks like `/#project/nexa`.

Pictures and text © Ish Singh. Map of India based on [@svg-maps/india](https://www.npmjs.com/package/@svg-maps/india) (CC BY 4.0), simplified. Client names, logos and product images belong to their owners.
