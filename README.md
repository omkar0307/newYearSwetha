# New Year 2027 — Interactive Scrapbook Greeting

A cozy, handmade-style interactive **New Year 2027** scrapbook website built with React, Vite, and TypeScript. Every piece of text, every image path, every photo crop, and the countdown date come from one file: **`public/content.json`**.

---

## Features

- **Cozy scrapbook aesthetic**: aged cream paper, woven brown fabric desk, maroon-red ink, soft pink accents, spiral notebook binding, washi tape, wax seals, vintage lace frame, and floating star/heart stickers.
- **Original cute SVG otter illustrations** tucked into editable image slots (replace any otter with your own photo, or reset back anytime).
- **Fixed 16:9 canvas** that scales smoothly to any screen, plus a friendly rotate-your-phone prompt on portrait mobile devices.
- **6 interactive screens**:
  1. Live countdown to **1 Jan 2027 00:00 local time** (with an always-working **"Let's Go!"** button)
  2. Notebook spread with a **3-photo strip** and **"Happy New Year 2027"**
  3. **"Things I want you to leave behind"** + **"Welcome 2027"** with otter
  4. Circular photo **"Another year, same us"** + **resolutions on a paper scroll**
  5. **"Three little things, just for you"** — 3 tappable otters opening:
     - **5a**: *"Things that make me happy"* (list + 4 polaroid photos)
     - **5b**: *"12 little wishes for your 12 months"* (Jan–Dec)
     - **5c**: *"The Sweet Letter"* (keychain photo frame + `From` field + scrollable typewriter letter)
  6. **Lace-framed closing** with otter and **Replay** button
- **Built-in visual editor at `?edit=true`** (invisible to normal visitors):
  - Click any text directly on the page to edit it (including the full letter modal preserving line breaks).
  - Add or remove items on any list.
  - Click any photo or otter to upload from your computer (stored in IndexedDB), paste an image URL, or type a `/images/...` path.
  - Drag-to-reposition and zoom crop controls + **Reset to default**.
  - Autosaves drafts in your browser.
  - **Export ZIP** bundles your updated `content.json` + uploaded images with paths rewritten, ready to drop right into `public/`.

---

## Run Locally

```bash
npm install
npm run dev
```

- **Visitor view**: `http://localhost:5173/`
- **Editor mode**: `http://localhost:5173/?edit=true`

---

## Personalize Without Touching Code

1. Open your site with **`?edit=true`** at the end of the URL (locally or after deploying to Vercel).
2. Click any text to edit it right on the page.
   - Use **+ Add item** and the trash icon to edit the *Leave behind*, *Resolutions*, and *Things that make me happy* lists.
   - On Screen **5c**, click the letter (or **Edit letter**) to write your full multi-paragraph note.
3. Click any photo (or any cute otter illustration!) to:
   - **Upload** an image from your computer,
   - **Paste** an image URL, or
   - **Type** a local path like `/images/photo1.jpg`.
4. Drag inside the preview box or adjust **Zoom / Horizontal / Vertical** sliders to frame each photo nicely.
5. Adjust the **countdown date & time** in the top editor toolbar if needed (default is `2027-01-01T00:00:00` local time).
6. Click **Export ZIP** in the top editor toolbar.
7. Unzip the downloaded file and copy:
   - `content.json` → into your project's **`public/`** folder (replace the existing file)
   - everything inside `images/` → into your project's **`public/images/`** folder
8. Refresh your site (without `?edit=true`) to verify your personalized greeting!

> **Tip:** Normal visitors who open the link without `?edit=true` only see the finished greeting—never the editor toolbar or outlines.

---

## Deploy to Vercel

1. Push this project folder to a new GitHub repository (make sure your updated `public/content.json` and `public/images/` files are committed).
2. Go to [vercel.com](https://vercel.com), click **Add New → Project**, and import your GitHub repository.
3. Vercel automatically detects **Vite**:
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
4. Click **Deploy**.
5. Share the clean URL (e.g., `https://your-scrapbook.vercel.app/`) with your special person!
6. Whenever you want to tweak something later, open `https://your-scrapbook.vercel.app/?edit=true`, make your changes, click **Export ZIP**, drop the files into `public/`, and push to GitHub—Vercel auto-redeploys in seconds.

*(Alternatively, deploy straight from your terminal with `npx vercel --prod`.)*
