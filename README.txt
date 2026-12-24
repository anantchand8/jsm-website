जन संघर्ष मोर्चा — वेबसाइट (Jan Sangharsh Morcha website)
December 2026

यह फ़ोल्डर किसी भी होस्टिंग पर सीधे डालने के लिए तैयार है। कोई सर्वर, डेटाबेस या build step नहीं चाहिए।
This folder is ready to upload to any static host. No server, database or build step is needed.


BEFORE GOING LIVE — भरने वाली जानकारी
Open index.html in any text editor, find this line near the bottom, and fill it in:

  const WHATSAPP = "";     e.g. "919876543210"  (91 + 10-digit number, no + or spaces)
  const PHONE = "", EMAIL = "", HOURS = "";

- WHATSAPP: the "शिकायत" and "सदस्य बनें" forms send the filled form to this WhatsApp number.
  Until it is filled, the form shows the message so the visitor can copy it.
- PHONE, EMAIL, HOURS: shown in the Contact section. Empty ones show "जल्द जोड़ा जाएगा".


DEPLOY — चार आसान तरीके (choose one)

1. Netlify (free, easiest)
   Go to app.netlify.com/drop and drag this whole folder onto the page. The site is live in a minute.
   Add your domain later under Domain settings.

2. Vercel (free)
   Sign in at vercel.com, choose Add New > Project > upload this folder (or push it to GitHub and import it).
   Framework preset: "Other". No build command. Output directory: the folder itself.

3. GitHub Pages (free)
   Create a repository, upload these files to it, then Settings > Pages > Deploy from branch > main / root.

4. Hostinger, GoDaddy, BigRock or any cPanel host
   Open File Manager, go to public_html, and upload every file in this folder (index.html must be at the top level).


DOMAIN
A .in or .org.in domain (for example jansangharshmorcha.in) costs about ₹500–900 a year.
Point it to the host using the host's own instructions. After it works, tell search engines
by adding the site in Google Search Console.


FILES
index.html             the whole website (Hindi + English, light and dark mode)
favicon.ico / .svg     browser tab icon
apple-touch-icon.png   iPhone home-screen icon
icon-*.png             Android / install icons
site.webmanifest       lets phones "Add to home screen"
og-image.png           picture shown when the link is shared on WhatsApp / Facebook
assets/                logo files for downloads or later use
robots.txt             lets search engines index the site

Fonts load from Google Fonts (Anek Devanagari, free licence).


GALLERY PHOTOS — तस्वीरें जोड़ना
1. Put the photo in assets/gallery/  (JPG, about 1200 px wide, under 300 KB), e.g. assets/gallery/guest-teachers.jpg
2. In index.html find "const GAL = [". Each line is one tile:
   ["", "21 दिसंबर 2026", "21 Dec 2026", "Hindi heading", "English heading", "Hindi text", "English text"]
3. Write the file name in the first quotes:  ["gallery/guest-teachers.jpg", "21 दिसंबर 2026", ...]
4. To add a new event, copy a line and change it. Tiles show 8 per page; new pages appear on their own.
