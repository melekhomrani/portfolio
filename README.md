# Portfolio

Source of [melekhomrani.github.io/portfolio](https://melekhomrani.github.io/portfolio/), the site of Melek Homrani, DevSecOps and platform engineer.

It is a static [Astro](https://astro.build) site. The hero is a transit map drawn as inline SVG: each line is a service, and each project is a station on the lines it used.

## Run it

You need Node 24.

```sh
npm install
npm run dev      # http://localhost:4321/portfolio/
```

## Change the content

All the text is in [`src/data/site.ts`](src/data/site.ts): services, projects, experience and contact details. The components only lay it out.

A new project also needs a station on the map. Add one, with its position, to both maps in [`src/components/HeroMap.astro`](src/components/HeroMap.astro).

## Publish

Push to `main`. [The workflow](.github/workflows/deploy.yml) builds the site, checks it and updates the live page. Pull requests are built and checked but not published.

The check fails if a page points at a missing file or if the home page grows past 100 KB. To run it yourself:

```sh
npm run build
npm run check
```

## Credits

Set in [Overpass](https://overpassfont.org), under the SIL Open Font License.
