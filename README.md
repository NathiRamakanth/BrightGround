# Darkness After Sunset — Aftersunset (BrightGround)

Static project website for **Team 12 (CSM-A)**, Centre for Innovation & Social Transformation (CIST), KG Reddy College of Engineering & Technology (Course `KG25AEN110`, Academic Year `2026–27`).

## Repository Structure

```text
.
├── .nojekyll
├── index.html
├── styles.css
├── script.js
├── README.md
└── assets/
    ├── B_Abhiram_HD.jpg
    ├── Charan_Teja_HD.jpg
    ├── Surya_Teja_HD.jpg
    └── B_Lokesh_Kumar_Yadav_HD.jpg
```

## Project Video

The walkthrough is embedded from YouTube: <https://youtu.be/2uKYfYZR_xs>. Use the speaker chapter buttons below the player to jump to each presentation section.

## Deploying to GitHub Pages (`gh-pages`)

1. Create a GitHub repository (e.g., `darkness-after-sunset`).
2. Push the contents of this folder to the `main` branch (or `gh-pages` branch):
   ```bash
   git init
   git add .
   git commit -m "Initial minimal site for Darkness After Sunset"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<your-repo>.git
   git push -u origin main
   ```
3. In GitHub, open **Settings → Pages → Build and deployment**, set **Source** to **Deploy from a branch**, select **`main` / `/ (root)`** (or `gh-pages`), and click **Save**.
