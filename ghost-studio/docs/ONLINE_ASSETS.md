# Online Assets · Phase 1

**Direct browser discovery worked.** In Ghost Studio’s left palette, choose **Online Assets**, enter a keyword and press Enter, or choose a category. Each result opens its Poly Haven page in a new tab.

## Implementation and API

`src/online-assets.js` loads only when the tab opens. It uses three public GET endpoints on `https://api.polyhaven.com` with no key, proxy or new dependency.

- `/assets?type=models` supplies the published model catalog, categories and thumbnail URLs. Studio holds the catalog in memory and filters by top-level category.
- `/search?q={keyword}&t=models` ranks matching IDs. Studio keeps results whose names, tags or categories match all keyword prefixes to reduce unrelated semantic matches.
- `/files/{id}` supplies format availability for six cards at a time. Studio checks for model URLs and links only to `https://polyhaven.com/a/{id}`. A failed listing leaves the source link usable.

[API specification](https://api.polyhaven.com/api-docs/swagger.json) · [API terms §§2.4–2.6](https://github.com/Poly-Haven/Public-API/blob/master/ToS.md) · [Asset license](https://polyhaven.com/license)

The models are CC0. The live service requires visible credit and an identifying User-Agent or Referer. Studio names Poly Haven and sends the Studio directory as the browser’s Referer, excluding query strings and fragments. Serve over HTTP(S). Local files lack a web referrer, and privacy settings can suppress it.

## Browser validation

Chromium loaded the branch HTML at `https://jonreacher.github.io/Musings/ghost-studio/` using Playwright routing for the document only. This simulated Pages without publishing. Live API responses returned HTTP 200 with `Access-Control-Allow-Origin: *`. The requests included the Studio path. The catalog contained 522 models.

| Query | Matches | First result |
| --- | ---: | --- |
| Crate | 16 | [Plastic Crate 03](https://polyhaven.com/a/plastic_crate_03) |
| Chair | 23 | [Green Chair 01](https://polyhaven.com/a/GreenChair_01) |
| Rock | 41 | [Rock Face 02](https://polyhaven.com/a/rock_face_02) |
| Tree | 26 | [Fir Tree 01](https://polyhaven.com/a/fir_tree_01) |
| Industrial | 111 | [Industrial Pipe Lamp](https://polyhaven.com/a/industrial_pipe_lamp) |
| Building | 16 | [Modular Urban Apartments Facade](https://polyhaven.com/a/modular_urban_apartments_facade) |

Each first result loaded a thumbnail and listed BLEND, glTF, FBX and USD download URLs with positive sizes. No model files were fetched. Category-only and combined searches, empty results, Show more, offline retry and switching back to local assets passed. No Poly Haven calls on startup or storage changes from discovery. Studio’s `test-studio.py` and `test-assets.py` also passed.

## Limits and next step

Counts and ranking can change. Buildings include modular parts. Discovery has no import, placement, persistence or Commander integration. After review and publication, repeat the six searches on Pages to confirm the deployed referrer and CORS behavior. Rebuild only Studio with `npm --prefix ridgeline run build -- --studio`.
