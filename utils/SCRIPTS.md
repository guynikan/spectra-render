# 🛠️ Scripts de Desenvolvimento

Scripts para automatizar o processo de atualização do `spectra-render-factories` no `CTX.Portal`.

## 📜 Script Disponível

### `./update-portal.sh` - Update Completo + Restart
**Uso:** Quando você fez mudanças no spectra-render e quer testar no CTX.Portal

```bash
./utils/update-portal.sh
# ou a partir do diretório utils:
cd utils && ./update-portal.sh
```

**O que faz:**
1. 📦 Build do `spectra-render-factories`
2. 📤 Publish via `yalc`
3. 🔄 Update no `CTX.Portal`
4. 🧹 Remove `.next` (força rebuild completo)
5. 🚀 Inicia `npm run dev:bradesco`

## 🎯 Quando Usar

- ✅ **Sempre** - Script único que faz tudo que você precisa
- ✅ **Primeira vez do dia** - Setup completo
- ✅ **Mudanças estruturais** - Força rebuild
- ✅ **Desenvolvimento geral** - Uma solução para tudo

## 🚨 Pré-requisitos

- Scripts assumem os caminhos padrão dos projetos
- `pnpm` instalado no `spectra-render`
- `npm` instalado no `CTX.Portal`
- Permissões para `sudo rm -rf .next`

## 🔧 Personalização

Se seus projetos estão em paths diferentes, edite os scripts e atualize os caminhos:

```bash
# Em cada script, altere estes paths:
cd /Users/ed/Documents/repos/spectra-render/packages/factories  # spectra-render
cd /Users/ed/Documents/repos/CTX.Portal                         # CTX.Portal
```

## 💡 Dicas

### Aliases Úteis
Adicione ao seu `~/.zshrc` ou `~/.bashrc` para acesso rápido:

```bash
# Spectra-render shortcuts
alias sr-update="cd /Users/ed/Documents/repos/spectra-render && ./utils/update-portal.sh"
```

Depois:
```bash
source ~/.zshrc  # ou ~/.bashrc
sr-update        # Update completo + restart de qualquer lugar
```

### Status do Script
- ✅ `update-portal.sh` - **Testado e funcionando**

### Troubleshooting
- Se `yalc` não estiver disponível: `npm install -g yalc`
- Se der erro de permissão: verificar se script tem `chmod +x`
- Se paths estiverem errados: editar caminhos nos scripts
