# Opara C. Martins — Portfolio Website

A responsive personal portfolio built with Next.js 14, React, TypeScript and custom CSS. It uses a premium midnight-navy visual direction with blue accents and is positioned primarily for coaches and course creators while presenting the broader digital service range.

## What's included
- Responsive one-page portfolio and navigation
- Personal introduction and supplied portrait (`public/martins.webp`)
- Website projects linked to their live websites
- Real Wix portfolio gallery image references for website, automation, e-commerce and graphic design samples
- Services, process, testimonial, contact details and social profiles
- Email enquiry link and Calendly booking link
- Basic SEO metadata and Open Graph metadata

## Run locally
1. Install Node.js 20 or later.
2. Extract this ZIP.
3. Open the extracted folder in a terminal.
4. Run `npm install`.
5. Run `npm run dev`.
6. Open http://localhost:3000.

## Deploy to Vercel
1. Extract this ZIP on your computer.
2. Create a new GitHub repository, for example `opara-martins-portfolio`.
3. Upload the contents of the extracted folder to the repository root (not the ZIP file itself).
4. Sign in at https://vercel.com and select **Add New → Project**.
5. Import the GitHub repository.
6. Keep the detected framework as **Next.js** and use the default build settings.
7. Click **Deploy**. Vercel will generate your live `.vercel.app` URL.

## Before/after deployment
- Confirm the email and phone number in `app/page.tsx`.
- Verify that the external Wix image links still load; they point to public Wix CDN assets surfaced from your existing portfolio pages.
- Replace Wix-hosted gallery image references with local copies later if you want all portfolio media hosted in this repository.
- Add selected AI video examples if you want that category to show visual samples.
- Once Vercel gives you the final URL, add it as the canonical URL in `app/layout.tsx` if you want canonical/Open Graph URL metadata.
- The contact CTA opens an email draft; no server-side contact form or database is configured.

## Verified source websites
- Main website portfolio: https://chimamartins10.wixsite.com/website-1
- Broader portfolio: https://chimamartins10.wixsite.com/martinsportfolio
- Automation gallery: https://chimamartins10.wixsite.com/martinsportfolio/about-1
- E-commerce gallery: https://chimamartins10.wixsite.com/martinsportfolio/about-1-2
- Graphics gallery: https://chimamartins10.wixsite.com/martinsportfolio/about-1-1

## Featured live projects
- Sonhar Sport — https://sonharsports.org
- Jenelle Tremblett — https://www.jenelletremblett.com
- Lauren Brooke — https://www.laurenbrookecosmetiques.com
- Sir4ourth — https://sir4ourth.com

Project descriptions are deliberately factual and avoid unverified performance claims. The existing Wix portfolio states that Martins has supported over 50 Etsy sellers; this is presented as a portfolio claim, not an independently audited statistic.
