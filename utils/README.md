# 🛠️ Utils - Spectra Render

Scripts e utilidades para desenvolvimento do **spectra-render**.

## 📁 Organização

```
utils/
├── README.md          # Esta documentação
├── SCRIPTS.md         # Documentação do script de desenvolvimento
└── update-portal.sh   # Script completo (build + yalc + restart)
```

## 🚀 Script Principal

| Script | Uso | Descrição |
|--------|-----|-----------|
| `update-portal.sh` | **Desenvolvimento geral** | Build + yalc + restart CTX.Portal |

## 📖 Documentação Completa

Veja [SCRIPTS.md](./SCRIPTS.md) para instruções detalhadas, exemplos e troubleshooting.

## ⚡ Uso Rápido

```bash
# A partir do root do spectra-render:
./utils/update-portal.sh   # Update completo + restart

# Ou entre no diretório utils:
cd utils
./update-portal.sh        # Update completo + restart
```

## 🔗 Aliases Recomendados

Adicione ao seu shell profile (`~/.zshrc` ou `~/.bashrc`):

```bash
alias sr-update="cd /Users/ed/Documents/repos/spectra-render && ./utils/update-portal.sh"
```

Então use de qualquer lugar:
```bash
sr-update  # Update completo + restart
```
