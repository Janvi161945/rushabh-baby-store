# ऋषभ बेबी स्टोर और दिव्यारा — वेबसाइट

यह सीधी HTML/CSS/JS वेबसाइट है। इसे बिल्ड करने की ज़रूरत नहीं है।

## फ़ाइलें
- `index.html` — पेज का ढांचा (फ़ोन के लिए बना एक पेज)
- `css/style.css` — डिज़ाइन
- `js/config.js` — दुकान की जानकारी: पता, फ़ोन, WhatsApp, Maps, Instagram, समय
- `js/data.js` — बच्चों और दिव्यारा की कैटेगरी, उनमें मिलने वाला सामान, और दुकान की फोटो की सूची
- `js/app.js` — कार्ड बनाना और WhatsApp मैसेज
- `assets/img/` — दुकान की असली फोटो

## Netlify पर मुफ़्त होस्टिंग (सबसे आसान)
1. ZIP फ़ाइल को अनज़िप करें (एक फ़ोल्डर बनेगा जिसमें index.html है)।
2. https://app.netlify.com/drop खोलें और Google/GitHub/ईमेल से मुफ़्त अकाउंट बनाएं।
3. वह पूरा फ़ोल्डर पेज पर खींचकर छोड़ दें (drag & drop)।
4. कुछ सेकंड में लिंक मिलेगा, जैसे `random-name.netlify.app`।
5. Site configuration → Change site name में जाकर नाम बदलें, जैसे `rushabhbabystore` → `rushabhbabystore.netlify.app`।
6. बाद में बदलाव करने हों: Deploys टैब में नया फ़ोल्डर फिर से ड्रैग करें।

## Vercel पर मुफ़्त होस्टिंग
1. https://vercel.com पर मुफ़्त अकाउंट बनाएं (GitHub से लॉगिन सबसे आसान)।
2. यह फ़ोल्डर GitHub पर नई repository में अपलोड करें (github.com → New repository → "uploading an existing file")।
3. Vercel में Add New → Project → वह repository चुनें → Framework: "Other" → Deploy।

## कैटेगरी या सामान बदलना
`js/data.js` खोलें। हर कैटेगरी ऐसी दिखती है:
`{ name: "स्कूल बैग", tone: "#e6e4ff", items: ["स्कूल बैग", "बैकपैक", "बच्चों के छोटे बैग"] },`
- `items` में नाम जोड़ें या हटाएं। हर नाम पर टैप करने से उसी सामान का WhatsApp मैसेज जाता है।
- नई फोटो जोड़नी हो तो फ़ाइल `assets/img/` में रखें और `PHOTOS` सूची में एक लाइन जोड़ें।
