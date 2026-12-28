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
    ├── B_Lokesh_Kumar_Yadav_HD.jpg
    └── Video_Project_1_HD.mp4   <-- add your video here
```

## Adding the HD Video Before Deploying

GitHub Pages supports files up to **100 MB**. Copy your video to `assets/Video_Project_1_HD.mp4`, or upscale and optimize it for fast web streaming with `ffmpeg`:

```bash
ffmpeg -i "Video Project 1.mp4" \
  -vf "scale=-2:1080:flags=lanczos,unsharp=5:5:0.8:3:3:0.4" \
  -c:v libx264 -preset slow -crf 21 -pix_fmt yuv420p \
  -c:a aac -b:a 160k -movflags +faststart \
  assets/Video_Project_1_HD.mp4
```

Alternatively, upload the video to YouTube (Unlisted) or Google Drive and paste the link into the embed field at the bottom of the page.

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
