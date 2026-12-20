# White Bridge Villa and Resort

Website for White Bridge Villa and Resort, a riverside villa on Siripathi Road, Kaluwamodara, Sri Lanka. Built with Next.js, React and Tailwind CSS, and exported as a static site for Netlify.

## Screenshots

### Hero and booking bar
![Hero section with the pool photo and booking bar](docs/screenshots/01-hero.webp)

### The villa
![The villa story section](docs/screenshots/02-the-villa.webp)

### Suites and villas
![Suites and villas cards](docs/screenshots/03-suites.webp)

### Amenities
![Signature comforts amenities grid](docs/screenshots/04-amenities.png)

### Experiences
![Experiences section](docs/screenshots/05-experiences.webp)

### Gallery
![Gallery with category filters](docs/screenshots/06-gallery.webp)

### Guest stories
![Testimonials carousel](docs/screenshots/07-testimonials.png)

### Location and contact
![Map, travel times and contact buttons](docs/screenshots/08-location.png)

## Run locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Build

```bash
npm run build
```

The static site is written to `out/`. Netlify uses the settings in `netlify.toml`.

## Editing content

Villa name, contact details, suites, amenities, experiences, gallery photos and testimonials are all in `lib/data.ts`. Gallery photos live in `public/gallery/`.
