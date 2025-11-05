# 📦 Guia de Instalação - Busca PJE

## Para Usuários Finais (Não-Técnicos)

### Opção 1: Usar o Instalador (Recomendado)

1. **Baixe o instalador**
   - Procure o arquivo `Busca PJE Setup X.X.X.exe` na pasta `dist/`
   - Se não existe, peça ao desenvolvedor para gerar o executável

2. **Execute o instalador**
   - Clique duas vezes no arquivo `.exe`
   - Siga as instruções na tela
   - Escolha a pasta de instalação (ou use a padrão)

3. **Execute a aplicação**
   - Procure "Busca PJE" no Menu Iniciar
   - Ou use o atalho criado na área de trabalho

### Opção 2: Versão Portable (Sem Instalação)

1. **Extraia os arquivos**
   - Vá para a pasta `dist/win-unpacked/`
   - Copie toda a pasta para onde desejar

2. **Execute a aplicação**
   - Entre na pasta copiada
   - Clique duas vezes em `Busca PJE.exe`

---

## Para Desenvolvedores

### Pré-requisitos

Certifique-se de ter instalado:
- **Node.js 18+** - [Download aqui](https://nodejs.org/)
- **Git** (opcional)

### Passo a Passo

#### 1. Instalar Dependências

Abra o terminal na pasta `electron-app/` e execute:

```bash
npm install
```

Isso vai instalar:
- Electron v28.0.0
- Electron Builder v24.9.0

**Tempo estimado**: 2-5 minutos (depende da internet)

#### 2. Testar em Modo Desenvolvimento

```bash
npm start
```

Isso abrirá a aplicação para testar sem gerar o executável.

**Atalhos úteis durante o teste:**
- `Ctrl+Shift+I` - Abrir Console do Desenvolvedor
- `Ctrl+R` - Recarregar a aplicação
- `F11` - Tela cheia

#### 3. Gerar o Executável

##### Para Windows x64 (64-bit)
```bash
npm run build
```

##### Para Windows x64 e x86 (32-bit e 64-bit)
```bash
npm run build-all
```

**Tempo estimado**: 3-10 minutos

**Arquivos gerados** em `dist/`:
```
dist/
├── Busca PJE Setup 1.0.0.exe    # Instalador
├── win-unpacked/                 # Versão portable
│   └── Busca PJE.exe
└── builder-debug.yml             # Log de build
```

#### 4. Distribuir

**Para usuários finais**, envie um dos seguintes:

1. **Instalador NSIS** (recomendado)
   - Arquivo: `Busca PJE Setup 1.0.0.exe`
   - Vantagens: Fácil instalação, atalhos automáticos, desinstalador

2. **Versão Portable** (alternativa)
   - Pasta: `win-unpacked/`
   - Vantagens: Não precisa instalar, pode rodar de pendrive

---

## Solução de Problemas

### Erro: "npm não é reconhecido"

**Causa**: Node.js não está instalado ou não está no PATH

**Solução**:
1. Instale o Node.js: https://nodejs.org/
2. Reinicie o terminal
3. Teste: `node --version`

### Erro durante npm install

**Causa**: Problemas de rede ou permissões

**Soluções**:
```bash
# Limpar cache do npm
npm cache clean --force

# Tentar novamente
npm install

# Ou com permissões de admin (Windows)
# Execute o CMD como Administrador
npm install
```

### Erro durante o build

**Causa 1**: Falta de espaço em disco
- Verifique se tem pelo menos 2GB livres

**Causa 2**: Antivírus bloqueando
- Adicione a pasta do projeto às exceções

**Causa 3**: Electron Builder não instalado
```bash
npm install electron-builder --save-dev
```

### Aplicação não abre após instalação

**Verificações**:
1. Verifique se o Windows SmartScreen não bloqueou
   - Clique em "Mais informações"
   - Clique em "Executar assim mesmo"

2. Verifique antivírus
   - Pode estar bloqueando apps não assinados
   - Adicione às exceções temporariamente para testar

3. Execute como Administrador
   - Clique com botão direito no executável
   - "Executar como administrador"

### Erro de CORS ao usar a aplicação

**Causa**: A API do PJE pode bloquear requisições

**Possíveis soluções**:
1. A API pode exigir autenticação
2. Verifique se está em rede autorizada
3. Contate o administrador da API

---

## Requisitos do Sistema

### Mínimos
- **OS**: Windows 7 ou superior
- **RAM**: 2GB
- **Espaço**: 200MB livres
- **Processador**: Dual-core 1.6GHz

### Recomendados
- **OS**: Windows 10/11
- **RAM**: 4GB ou mais
- **Espaço**: 500MB livres
- **Processador**: Quad-core 2.0GHz

---

## Customização

### Alterar Ícone

1. Prepare uma imagem 256x256px em PNG
2. Converta para ICO (use: https://icoconvert.com/)
3. Substitua `assets/icon.ico`
4. Rebuild: `npm run build`

### Alterar Nome da Aplicação

Edite `package.json`:
```json
{
  "name": "seu-nome-app",
  "productName": "Nome Exibido",
  "version": "1.0.0"
}
```

### Alterar Versão

No `package.json`, mude:
```json
{
  "version": "2.0.0"
}
```

---

## Comandos Úteis

```bash
# Instalar dependências
npm install

# Rodar em modo dev
npm start

# Build para Windows
npm run build

# Build completo (32 e 64 bit)
npm run build-all

# Limpar cache e reinstalar
rm -rf node_modules package-lock.json
npm install

# Ver versão do Electron
npx electron --version

# Ver versão do Node
node --version
```

---

## Próximos Passos

1. ✅ Testar a aplicação em modo dev
2. ✅ Gerar o executável
3. ✅ Testar o instalador
4. ✅ Distribuir para usuários
5. 📝 Coletar feedback
6. 🔄 Atualizar e melhorar

---

## Suporte

**Problemas?**
- Abra uma issue no GitHub
- Envie email para o suporte
- Consulte a documentação completa no README.md

**Desenvolvido com ❤️**
