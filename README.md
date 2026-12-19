# xtreampackages.com — static website

Pages: index, services, gallery (Our Work), about, faq, contact, 404.
No build step. Just upload this folder.

## 1. Add your details (one place)
Open `site.js` and edit the `SITE` block at the top: phone, WhatsApp number,
email, address and hours. These fill in automatically on every page.

## 2. Swap in real photos (recommended)
The bottles and boxes are SVG illustrations. To use photos, put images in
`img/` and replace an `<svg>…</svg>` block with
`<img src="img/your-photo.jpg" alt="Describe the product">`.
Gallery tiles are in `gallery.html`. Square images about 1000×1000 px work best.
If you use images from Vecteezy's free licence, check the attribution requirement.

## 3. Deploy free on Netlify
1. Go to https://app.netlify.com/drop and drag this whole folder in.
2. In Netlify, open **Domain management → Add a domain** and enter `xtreampackages.com`.
3. In GoDaddy, open **My Products → xtreampackages.com → DNS** and set:
   | Type  | Name | Value                         |
   |-------|------|-------------------------------|
   | A     | @    | 75.2.60.5                     |
   | CNAME | www  | your-site-name.netlify.app    |
   Delete any existing GoDaddy "Parked"/"WebsiteBuilder" A record for `@` first.
4. Wait 10 min–a few hours, then click **Verify DNS → Provision certificate** (free HTTPS) in Netlify.
Netlify shows the exact DNS values for your site in step 2. Use those if they differ from the table above.

The contact form opens WhatsApp or email with the enquiry filled in, so there's no server or form service to set up.
