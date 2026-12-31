#!/data/data/com.termux/files/usr/bin/bash
cd ~/studyhub-medical-uganda
TOKEN=$(cat ~/.github_token | tr -d '\n\r ')
git add .
git commit -m "${1:-Update StudyHub notes}" || true
git -c credential.helper="!f() { echo username=DAILY-MONEY-INVESTMENT; echo password=$TOKEN; }; f" push
echo "✅ Pushed to GitHub — Vercel auto-deploys in ~30s"
