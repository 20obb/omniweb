# Builds the site and force-pushes the dist/ folder to the gh-pages branch
# (classic GitHub Pages deployment, no GitHub Actions required).
#
# Usage (from the project folder):
#   powershell -ExecutionPolicy Bypass -File .\deploy-gh-pages.ps1
#
# Then in GitHub: Settings -> Pages -> Source: Deploy from a branch
#                 Branch: gh-pages  /  (root)  -> Save

$ErrorActionPreference = 'Stop'
$Remote = 'https://github.com/20obb/omniweb.git'

npm install
npm run build

Push-Location dist
try {
    if (-not (Test-Path .git)) {
        git init
    }
    git add -A
    git commit --allow-empty -m "Deploy built site"
    git branch -M gh-pages

    if (git remote) { git remote remove origin }
    git remote add origin $Remote

    git push -f origin gh-pages
} finally {
    Pop-Location
}

Write-Host ""
Write-Host "Done. Now open: https://github.com/20obb/omniweb/settings/pages"
Write-Host "Source: Deploy from a branch -> Branch: gh-pages -> / (root) -> Save"
