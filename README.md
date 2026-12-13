# Rushabh Baby Store & Divyaraa — Website

A simple, phone-first website for **Rushabh Baby Store** (kids' products) and **Divyaraa** (women's jewellery, handbags and accessories), Old Ausa Road, Latur.

The site is in Hindi. Customers browse the categories and tap to enquire on **WhatsApp** or **call** the store.

It is plain HTML, CSS and JavaScript, with no build step and no dependencies.

## What's on the page
- Header with Instagram, Call and WhatsApp buttons
- Store photo, a short introduction, and big WhatsApp / Call buttons
- **Kids' categories** (8): baby wear, girls' wear, boys' wear, toys & soft toys, school bags, footwear, baby essentials, gifts & accessories
- **Divyaraa categories** (6): jewellery, earrings, necklaces, handbags, purses & wallets, fashion accessories
- Tapping any item name opens WhatsApp with a ready-made Hindi message for that item
- Store photo gallery (swipe)
- Address with a Google Maps link, phone number, store timings and Instagram
- Call / WhatsApp bar fixed to the bottom of the screen on phones

## Files
| File | What it holds |
|---|---|
| `index.html` | Page structure |
| `css/style.css` | All styling |
| `js/config.js` | Store details: name, address, phone, WhatsApp number, Maps link, Instagram, timings |
| `js/data.js` | Kids' and Divyaraa categories, the items in each, and the photo gallery list |
| `js/app.js` | Builds the cards and the WhatsApp messages |
| `assets/img/` | Real store photos |

## Common edits
**Change store details:** edit `js/config.js`. Any field left empty (`""`) is hidden on the site.
```js
hours: "Mon – Sun: 10 AM – 9 PM",
mapsUrl: "https://maps.app.goo.gl/...",   // Google Maps "Share" link
```

**Add or change items:** edit `js/data.js`.
```js
{ name: "स्कूल बैग", tone: "#e6e4ff", items: ["स्कूल बैग", "बैकपैक", "बच्चों के छोटे बैग"] },
```
- `name`: category name
- `tone`: card colour
- `items`: item names; each becomes a WhatsApp link

**Add a photo:** put the image in `assets/img/` (JPG, under about 200 KB), then add a line to `PHOTOS` in `js/data.js`:
```js
{ src: "assets/img/new-photo.jpg", cap: "Caption" },
```

## Hosting (free)
**Netlify**
1. Go to app.netlify.com → Add new site → Import an existing project → GitHub.
2. Choose this repository.
3. Leave the build command and publish directory empty, then click Deploy.
4. Change the site name under Site configuration (for example `rushabhbabystore.netlify.app`).

**Vercel**
1. Go to vercel.com/new and import this repository.
2. Set Framework Preset to "Other", then click Deploy.

Every push to `main` redeploys the site automatically.

## Contact
Rushabh Baby Store, Malang Complex, Old Ausa Road, Latur
Phone / WhatsApp: +91 89992 97790 · Instagram: [@rushabhbabystore](https://www.instagram.com/rushabhbabystore/)
