# Tienda Mexicana Mí Lupita

Website draft for the store at 1701 Highway 544, Conway, SC, in English and Spanish.

## Changing things

| To change | Edit |
|---|---|
| Any wording, in either language | `js/textos.js` |
| Phone, address, hours, holiday hours, Google rating | `js/tienda.js` |
| Which products stand on the shelves, and the card sayings | `js/tienda.js` |
| Card pictures | replace the file in `images/cartas/`, same name |

The site opens in Spanish for visitors whose browser is in Spanish, and in English for everyone else.
The button in the menu bar switches it, and the choice is remembered. Add `?lang=es` to a link to open it in Spanish.

To see it on your own computer it needs a small web server (`python3 -m http.server`), not a double-click.

## Before launch

- [ ] The store confirms what it really sells. The shelves are a draft.
- [ ] The store confirms the hours, including the holidays.
- [ ] A Spanish speaker at the store reads both versions.
- [ ] Add real photos and the store's logo, if there is one.
- [ ] Check that the Google map loads.
- [ ] Remove the `noindex` line in `index.html` so Google can list the site.
