# 🚀 Início Rápido - Busca PJE

## Gerar o Executável (.exe) em 3 Passos

### ⚡ Método Rápido (Windows)

1. **Abra o terminal** na pasta `electron-app/`

2. **Execute o script de build:**
   ```bash
   build.bat
   ```

3. **Escolha a opção 3** para gerar o executável completo

Pronto! O arquivo `.exe` estará em `dist/`

---

### 📋 Método Manual

#### Windows (CMD/PowerShell)

```bash
# 1. Instalar dependências (primeira vez apenas)
npm install

# 2. Gerar executável
npm run build
```

#### Linux/Mac

```bash
# 1. Instalar dependências (primeira vez apenas)
npm install

# 2. Usar o script de build
./build.sh
```

---

## 📁 Onde encontrar o executável?

Após o build, procure em:

```
electron-app/
└── dist/
    ├── Busca PJE Setup 1.0.0.exe    ← Instalador (distribua este!)
    └── win-unpacked/
        └── Busca PJE.exe             ← Versão portable
```

---

## ⚙️ Opções de Build

| Comando | O que faz |
|---------|-----------|
| `npm start` | Testa a aplicação sem gerar .exe |
| `npm run build` | Gera .exe apenas para 64-bit |
| `npm run build-all` | Gera .exe para 32-bit e 64-bit |

---

## 🐛 Problemas Comuns

### "npm não é reconhecido"
➜ Instale o Node.js: https://nodejs.org/

### Erro durante npm install
```bash
# Limpe o cache e tente novamente
npm cache clean --force
npm install
```

### Build muito lento
➜ Normal! Pode levar 5-10 minutos na primeira vez

---

## ✅ Checklist Antes de Distribuir

- [ ] Testou a aplicação com `npm start`?
- [ ] Executável foi gerado sem erros?
- [ ] Testou o instalador em uma máquina limpa?
- [ ] Verificou se a aplicação abre corretamente?
- [ ] Testou a busca na API?

---

## 📊 Tamanhos Aproximados

| Arquivo | Tamanho |
|---------|---------|
| Instalador (.exe) | ~80 MB |
| Aplicação instalada | ~150 MB |
| Versão portable | ~150 MB |

---

## 🎯 Próximos Passos

1. ✅ Gerar o executável
2. 🧪 Testar em outra máquina
3. 📤 Distribuir para usuários
4. 💬 Coletar feedback
5. 🔄 Atualizar conforme necessário

---

## 📞 Precisa de Ajuda?

- 📖 Leia o `README.md` completo
- 📋 Consulte `INSTALACAO.md` para detalhes
- 🐛 Abra uma issue no GitHub

---

**Tempo total estimado**: ~10 minutos (incluindo download de dependências)
