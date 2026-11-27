# Nailtastic website

Next.js 16 + Tailwind CSS 4 + Three.js (React Three Fiber) + Motion + Lenis.

## Run it
```
npm install
npm run dev        # http://localhost:3000
npm run build      # static site in ./out (upload that folder to any host)
```

## Edit your shop
- `lib/data.ts`: WhatsApp number, Instagram handle, categories, products, prices (`null` = "Price on DM").
- `public/img/`: product photos (`<id>.webp` = 4:5 card, `<id>-full.webp` = full reel frame).
- `components/three/JewelScene.tsx`: the 3D jhumkas and bangles in the hero.
