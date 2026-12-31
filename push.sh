#!/data/data/com.termux/files/usr/bin/bash
cd ~/studyhub-medical-uganda
git add .
git commit -m "${1:-Update StudyHub content}"
git push
echo "✅ Pushed to GitHub — Vercel will redeploy in ~30s"
