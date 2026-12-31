# ApexCanvas — PWA + Clerk + Supabase Setup Guide

## 1. Files Included
- `index.html` — Complete responsive Painting Inventory Web App / PWA
- `manifest.json` — Installable PWA configuration
- `sw.js` — Service Worker for offline caching
- `supabase-schema.sql` — Database table (`width_cm` / `height_cm` auto-calculated!) + RLS policies
- `clerk-supabase-setup.js` — Ready-to-use Clerk JWT + Supabase sync module

## 2. Quick Setup Steps
1. **Supabase**: Apna project banayein -> SQL Editor kholein -> `supabase-schema.sql` paste karke Run karein.
2. **Clerk**: Dashboard mein naya app banayein -> **JWT Templates** mein `supabase` template add karein -> apni Publishable Key copy karein.
3. **Host Karein**: Is poore folder ko **Vercel**, **Netlify**, ya **GitHub Pages** par upload karein (HTTPS par PWA install button automatic aa jayega).
4. **Manifest Link**: `index.html` ke `<head>` mein yeh line add karein:
   ```html
   <link rel="manifest" href="manifest.json" />
   ```
