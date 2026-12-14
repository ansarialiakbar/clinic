# Dental Clinic Demo Template (Next.js + Tailwind CSS)

A reusable, static, mobile-first demo website designed for dental clinics in India. Built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, and **lucide-react**, with **all business content and brand colors centralized in a single config file** (`src/config/clinic.ts`) for rapid client rebranding.

> **Note:** The default configuration uses fictional sample data for **SmileCare Dental Clinic** (Indiranagar, Bengaluru) for demo purposes.

---

## Tech Stack

- **Framework:** Next.js (App Router, TypeScript)
- **Styling:** Tailwind CSS v4 + CSS custom properties for instant theme switching
- **Icons:** `lucide-react`
- **Fonts:** `Plus Jakarta Sans` & `Inter` via `next/font/google`
- **Architecture:** 100% static frontend — no backend, no database, no paid APIs
- **Booking Flow:** Client-validated appointment form that opens `wa.me` with a formatted prefilled WhatsApp message

---

## 1. Run Locally

### Prerequisites
- **Node.js** 18.18+ (20+ recommended)
- **npm** 9+

### Steps
```bash
# 1. Install dependencies
npm install

# 2. Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Quality Checks
```bash
# Run ESLint
npm run lint

# Build production bundle
npm run build
```

---

## 2. Customize for a New Clinic (`src/config/clinic.ts`)

Every piece of business copy, contact information, service card, review, FAQ, and SEO metadata lives in **`src/config/clinic.ts`**. You do not need to edit any component files to rebrand for a client.

### Step-by-Step Checklist
1. **Business Identity & SEO**
   - Update `clinicName`, `shortName`, `tagline`, and `siteUrl` (your Vercel or custom domain).
   - Update `seo.title`, `seo.description`, and `seo.keywords`. These automatically populate `<title>`, meta description, Open Graph tags, `sitemap.xml`, `robots.txt`, and `Dentist` JSON-LD structured data.
2. **Contact & WhatsApp**
   - Update `phone` (E.164 format, e.g. `+9198XXXXXXXX`) and `phoneDisplay` (formatted for display).
   - Update `whatsappNumber` with country code and **no `+` sign** (e.g. `"919820451230"`).
   - Update `whatsappDefaultMessage`, `email`, `address`, `city`, `state`, `postalCode`, and `workingHours`.
3. **Google Maps Embed & Directions**
   - Open Google Maps → search the clinic → click **Share → Embed a map** → copy the `src="..."` URL into `googleMapsEmbedUrl`.
   - Paste the shareable Google Maps link into `directionsUrl`.
4. **Doctor Profile & Stats**
   - Update `doctorName`, `doctorQualifications`, `doctorRole`, `doctorBio`, `doctorHighlights`, `yearsOfExperience`, and `patientsTreated`.
   - Keep `trustStats` (4 stats) synced with your real clinic numbers.
5. **Services, Why Choose Us, How It Works & FAQs**
   - Edit the 6 items in `services` (available icon keys are typed in `ClinicIconName` inside `src/config/clinic.ts` and mapped in `src/lib/icons.tsx`).
   - Edit `whyChooseUs` (4 points), `howItWorks` (3 steps), and `faqs`.
6. **Patient Reviews**
   - Replace `testimonials` with real clinic reviews.
   - Set `sample: false` once using genuine patient testimonials (setting `sample: true` displays a subtle `"Sample review"` badge on the card).
7. **Social Links & Footer**
   - Update `socialLinks` URLs and `footer.copyrightText` / `footer.demoDisclaimer` (remove or adjust the demo disclaimer before going live for a client).

---

## 3. Change Brand Colors

Inside `src/config/clinic.ts`, edit the `colors` object:

```ts
colors: {
  primary: "#0F766E",       // Main brand buttons, active links, section accents
  primaryDark: "#115E59",   // Darker hover shade (keep WCAG AA contrast with white text)
  primarySoft: "#F0FDFA",   // Light background tint
  secondary: "#0284C7",     // Supporting accent color
  secondarySoft: "#F0F9FF", // Soft secondary section background
  accent: "#F59E0B",        // Highlight / star accent
}
```

These values are injected as CSS custom properties in `src/app/layout.tsx` and mapped into Tailwind theme tokens in `src/app/globals.css`. No CSS edits are required.

---

## 4. Replace Placeholder Images

Placeholder vector graphics are stored in `public/images/`:

| Placeholder File | Usage | Recommended Real Photo Replacement |
| --- | --- | --- |
| `public/images/hero-dental.svg` | Hero section visual | Clinic interior / smiling patient photo (`.webp` or `.jpg`, ~1200×975px) |
| `public/images/doctor-placeholder.svg` | About the Doctor portrait | Lead dentist headshot (`.webp` or `.jpg`, ~800×900px, portrait orientation) |
| `public/images/og-placeholder.svg` | Open Graph social preview | Branded social card image (`.png` or `.jpg`, 1200×630px) |
| `public/favicon.svg` | Browser tab icon | Clinic logo icon (`.svg` or `.png`) |

**How to swap:**
1. Add your real photos into `public/images/` (e.g., `hero-clinic.webp`, `dr-ananya.webp`, `og-cover.jpg`).
2. Update the paths and `alt` descriptions in `src/config/clinic.ts`:
   - `hero.image.src` & `hero.image.alt`
   - `doctorImage.src` & `doctorImage.alt`
   - `seo.ogImage`
3. Keep real images optimized (< 200 KB) for 90+ mobile Lighthouse Performance scores.

---

## 5. Deploy to Vercel (Zero Configuration)

1. Push this repository to **GitHub**, **GitLab**, or **Bitbucket**.
2. Go to [vercel.com/new](https://vercel.com/new) and import your repository.
3. Keep all default settings (Framework Preset: **Next.js**). No environment variables or database setup required.
4. Click **Deploy**.
5. After deployment, update `siteUrl` in `src/config/clinic.ts` to match your live domain so Open Graph, `sitemap.xml`, and `robots.txt` point to the production URL.

---

## Project Structure

```text
├── public/
│   ├── favicon.svg
│   └── images/                  # SVG placeholders (swap with real clinic photos)
├── src/
│   ├── app/
│   │   ├── globals.css          # Tailwind v4 theme variables & reduced-motion rules
│   │   ├── layout.tsx           # Fonts, SEO metadata, CSS vars, Dentist JSON-LD
│   │   ├── page.tsx             # Single-page composition of all sections
│   │   ├── robots.ts            # Generated robots.txt
│   │   └── sitemap.ts           # Generated sitemap.xml
│   ├── components/              # One clean component per page section
│   ├── config/
│   │   └── clinic.ts            # Central clinic customization file
│   └── lib/
│       ├── icons.tsx            # Safe string-to-lucide-react icon mapper
│       └── whatsapp.ts          # wa.me URL & message builders
└── next.config.ts
```
