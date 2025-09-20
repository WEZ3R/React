param(
  [string]$projectName
)

if (-not $projectName) {
  Write-Host "Usage: .\create-react-vite.ps1 -projectName nom-du-projet"
  exit 1
}

Write-Host "Création du projet React avec Vite : $projectName"
npm init vite@latest $projectName -- --template react

Set-Location $projectName

Write-Host "Installation des dépendances..."
npm install

Write-Host "Démarrage du serveur dev..."
npm run dev
