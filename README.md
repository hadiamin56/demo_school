# Kindergarten — school website

A modern early-learning-center website built with **React 19**, **Tailwind CSS v4**, **React Router** and **Framer Motion**, bundled with **Vite**.

## Getting started

```bash
npm install
npm run dev      # start the dev server
npm run build    # production build into dist/
npm run preview  # preview the production build
```

## Pages (25 routes)

Home · About · Programs · Program details (8) · News · News details (9) · Teachers · Teacher details (4) · Gallery · Daily plan · Facilities · Admissions · Events · FAQ · Careers · Contact · Parent reviews · Weekly menu · Virtual tour · Parent portal (demo) · Safety & care · Terms · Privacy · 404

## Project structure

```
src/
  components/   Layout, Header (animated mega menu), Footer/CTA, shared UI, form controls, motion helpers
  data/         Programs, news, teachers, events, FAQs, menu, site info — edit content here
  pages/        One file per page
public/
  images/       Photos     videos/hero.mp4   Home hero video
```

## Animations (Framer Motion)

Page transitions · scroll-reveal and staggered lists · animated hero with parallax · floating badges/doodles · count-up stats · marquee ribbon · animated mega menu and mobile drawer · accordion height animation · shared-layout tab/filter pills · lightbox · scroll progress bar · hover/tap micro-interactions. All motion respects `prefers-reduced-motion`.

## Customising

- Contact details, navigation and stats: `src/data/site.js`
- Colors and fonts: the `@theme` block in `src/index.css`
- Replace `public/videos/hero.mp4` with your own hero video (same filename).
- Fees, events, menu and phone numbers are placeholders — update them before launch.

## Collecting applications

The Admissions page unlocks its **Apply now** form once every document in the checklist is ticked. On submit the application is saved in the visitor's browser (`localStorage` key `kg-applications`) and a reference number is shown.

To receive applications for real, set `VITE_APPLY_ENDPOINT` to a URL that accepts a JSON `POST` (Formspree, a Google Apps Script web app, or your own API) before building:

```bash
VITE_APPLY_ENDPOINT=https://example.com/your-endpoint npm run build
```
