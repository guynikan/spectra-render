#!/bin/bash

# Script para atualizar spectra-render no CTX.Portal
# Automatiza: build + yalc publish + yalc update + restart dev server

set -e  # Para no primeiro erro

echo "🚀 Iniciando atualização do CTX.Portal com spectra-render..."

# 1. Build e publish do spectra-render-factories
echo "📦 Building spectra-render-factories..."
cd /Users/ed/Documents/repos/spectra-render/packages/factories
pnpm build

echo "📤 Publishing with yalc..."
npx yalc publish

# 2. Update no CTX.Portal  
echo "🔄 Updating yalc packages in CTX.Portal..."
cd /Users/ed/Documents/repos/CTX.Portal
npx yalc update

# 3. Limpar .next e restart dev server
echo "🧹 Cleaning .next directory..."
sudo rm -rf .next

echo "🏃 Starting dev server..."
echo "✨ CTX.Portal will be available at http://localhost:3000"
npm run dev:bradesco
