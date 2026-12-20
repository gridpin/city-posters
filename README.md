# City Posters

Your city, drawn from its front doors. Make one at **[posters.gridpin.dev](https://posters.gridpin.dev/)**, free, in the browser.

![Paris drawn from its front doors](pictures/paris.jpg)

Every street you see is made of addresses: one dot for a door, joined along the street. There is no map underneath.

- **City of doors**: the streets of 47 cities
- **House numbers**: each door coloured by its number
- **My name**: every street of a country that carries your name
- **My number**: all doors with your house number
- **Two homes**: two cities in one circle
- **City in words**: no lines, only the names of its streets, each along its street
- **Name from streets**: your name, each letter a real street somewhere in the 47 cities (`build_letters.mjs` finds them)

20 styles; sizes for a wall, a phone, a desktop and social networks. The link keeps the picture: copy it, and it opens the same one.

| My name | Two homes |
|---|---|
| ![Streets named after a person](pictures/name.jpg) | ![Two cities in one circle](pictures/two.jpg) |

## Run it yourself

There is no build step and no server code. Clone the repository (about 2 MB) and serve the folder:

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000/. Paris is in the repository and works without the internet. The other 46 cities and the street names are loaded from posters.gridpin.dev when you choose them: together they weigh 135 MB, too much for a git history.

To keep a city in your copy, download its file; a file in `data/` always comes first:

```bash
curl -o data/city/berlin.bin https://posters.gridpin.dev/data/city/berlin.bin
```

The tests need Node 20 or newer; those that read street names are skipped when the names are not in the copy:

```bash
node --test core.test.mjs
```

| File | What it does |
|---|---|
| `core.mjs` | reads the data files and draws the pictures; the styles are at the top |
| `search.mjs`, `combo.mjs` | suggestions for cities, countries and names |
| `app.mjs`, `index.html`, `theme.js` | the page |
| `figma/` | the Figma plugin |
| `data/city/paris.bin` | doors of one city: street, house number, point |
| `data/cities.json`, `data/popular.json` | the list of cities and the names suggested for each country |

The address of the other data files is `data-far` in the second line of `index.html`. Street names are in `data/name/<country>/<first two letters>.bin`.

A data file is gzip: four bytes with the length of a JSON header, the header, then arrays of numbers. `unpack` and `readCity` in `core.mjs` read it in a dozen lines.

## In Figma

`figma/` is the same thing as a Figma plugin: it puts a poster into your file, with the streets as vector layers and the city name as text. To run it from this copy, open the Figma desktop app, choose Plugins → Development → Import plugin from manifest and point it at `figma/manifest.json`.

After a change in `core.mjs` or in `figma/`, rebuild its window and run its tests:

```bash
node figma/build.mjs
```

```bash
node --test figma/figma.test.mjs
```

## Licences

The code is under the [MIT licence](LICENSE). The data are not ours: they come from open address registers, each with its own terms, listed in [credits.html](credits.html). Keep the source line of a picture when you publish it. The Australian data may not be used to compile addresses for sending mail.

## Where the doors come from

City Posters is made by [GridPin](https://gridpin.dev/), an offline geocoder: the addresses of a country in one file. Found a mistake or miss your city? Write to contact@gridpin.dev.
