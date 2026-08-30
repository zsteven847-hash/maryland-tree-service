# Maryland Tree Service - High-Converting Website

A high-converting, fully responsive, production-ready website for a Maryland Tree Service company built with semantic HTML5, Tailwind CSS, Material Symbols, and modern JavaScript.

## 🚀 Quick Start (Local Run)

You can serve the website locally with any of the following:

### Option 1: Ruby (Built-in on macOS)
```bash
ruby serve.rb
```

### Option 2: Python 3
```bash
python3 serve.py
```

### Option 3: Standard Web Browser
Open `index.html` directly in any modern browser.

Once running, access the site at:
👉 **[http://localhost:8000](http://localhost:8000)**

---

## 📋 Features & Highlights

- **Visual Foundation Preserved**: Faithfully matches the Stitch design palette (Deep Hunter Green `#2F4F4F`, Safety Orange `#FF5722`, Slate Gray `#2F3E46`, Montserrat & Inter typography).
- **High-Converting Lead Architecture**:
  - Prominent Click-to-Call links (`tel:2405550199`) across Header, Hero, Mobile Sticky Bar, and CTAs.
  - Floating Hero Estimate Form with live phone auto-formatter `(XXX) XXX-XXXX`.
  - Quick Quote Interactive Modal for instant 30-second estimate requests.
  - Dynamic service pre-selection when clicking "Get Estimate" on any service card.
- **Sticky Mobile Bottom Bar**: Fixed dual-action buttons (**Call Now** & **Free Estimate**) with safe-area insets.
- **Mobile Navigation Drawer**: Smooth slide-down menu with automatic close on link click.
- **Interactive FAQ Accordion**: Expandable Q&A with proper ARIA accessibility.
- **Maryland SEO & Structured Data**:
  - Full Meta tags, Open Graph, Twitter Cards, and Maryland Geo Tags (`US-MD`).
  - **Schema.org JSON-LD** for `TreeService`, `LocalBusiness`, and `FAQPage` rich snippets.
- **GoHighLevel / CRM & Analytics Ready**:
  - Capture UTM parameters (`utm_source`, `utm_medium`, `utm_campaign`, `utm_term`, `utm_content`, `gclid`).
  - Dispatches `treeService:leadSubmitted` custom DOM events for Google Tag Manager & Meta Pixel.
  - Ready for GoHighLevel webhook integration via `CONFIG.webhookUrl` in `js/app.js`.
  - LocalStorage lead backup.

---

## 🔌 Connecting to GoHighLevel (GHL) / CRM

1. Open [`js/app.js`](file:///Users/asteven/.gemini/antigravity/scratch/maryland-tree-service/js/app.js).
2. Set your GoHighLevel inbound webhook URL in the `CONFIG` object:
   ```javascript
   const CONFIG = {
     webhookUrl: 'https://services.leadconnectorhq.com/hooks/YOUR_INBOUND_WEBHOOK_KEY',
     companyPhone: '(240) 555-0199',
     companyEmail: 'estimates@marylandtreeservice.com'
   };
   ```
3. Form submissions will automatically post JSON payloads containing:
   - `name`: Customer Full Name
   - `phone`: Formatted Phone Number
   - `raw_phone`: Clean 10-digit digits
   - `location`: Maryland City / ZIP Code
   - `service`: Selected Tree Service
   - `notes`: Project Details
   - `source_form`: "Hero Main Estimate Form" or "Modal Quick Estimate Form"
   - `utm_source`, `utm_medium`, `utm_campaign`, `gclid`: Campaign tracking data

---

## 📁 File Structure

```
maryland-tree-service/
├── index.html         # Main semantic SEO-optimized webpage with Schema.org JSON-LD
├── css/
│   └── styles.css     # Custom animations, card hover, modal backdrop, focus rings
├── js/
│   └── app.js         # GHL webhook handler, phone formatter, UTM capture, modal, drawer, FAQ
├── images/
│   └── logo.svg       # Brand vector logo
├── serve.rb           # Native macOS Ruby WEBrick local HTTP server
├── serve.py           # Python 3 local HTTP server
└── README.md          # Project documentation and CRM setup instructions
```
