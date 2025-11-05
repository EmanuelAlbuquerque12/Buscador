# 🖥️ Busca PJE - Aplicação Desktop

Sistema de Busca de Comunicações PJE em formato de aplicação desktop (.exe) construído com Electron.

## 📋 Pré-requisitos

- Node.js 18+ instalado
- npm ou yarn

## 🚀 Como Gerar o Executável (.exe)

### 1. Instalar Dependências

```bash
cd electron-app
npm install
```

### 2. Testar a Aplicação

```bash
npm start
```

Isso abrirá a aplicação em modo de desenvolvimento.

### 3. Gerar o Executável Windows (.exe)

#### Opção 1: Gerar apenas para arquitetura x64
```bash
npm run build
```

#### Opção 2: Gerar para x64 e x86 (32-bit)
```bash
npm run build-all
```

O executável será gerado na pasta `dist/` com instalador NSIS.

### 4. Arquivos Gerados

Após o build, você encontrará na pasta `dist/`:

- `Busca PJE Setup X.X.X.exe` - Instalador NSIS
- Pasta `win-unpacked/` - Versão portable (sem instalação)

## 📦 Estrutura do Projeto

```
electron-app/
├── main.js              # Entry point do Electron
├── package.json         # Configurações e dependências
├── src/
│   └── index.html      # Interface da aplicação
├── assets/             # Ícones e recursos
└── dist/               # Executáveis gerados (após build)
```

## ✨ Funcionalidades

### Formulário de Busca
- 🔍 Número do Processo
- 👤 Nome da Parte
- ⚖️ Nome do Advogado
- 📅 Data de Disponibilização (Início)
- 📅 Data de Disponibilização (Fim)

### Validações
- ✓ Pelo menos um campo deve ser preenchido
- ✓ Data início deve ser <= data fim
- ✓ Feedback visual de erros

### Interface
- ✨ Design moderno e responsivo
- 🎨 Gradientes e animações suaves
- 📊 Exibição organizada de resultados
- 💻 Menu personalizado com atalhos

## ⌨️ Atalhos de Teclado

| Atalho | Função |
|--------|--------|
| `Ctrl+R` | Recarregar página |
| `Ctrl+Q` | Sair da aplicação |
| `Ctrl++` | Aumentar zoom |
| `Ctrl+-` | Diminuir zoom |
| `Ctrl+0` | Resetar zoom |
| `F11` | Tela cheia |
| `Ctrl+Shift+I` | Console desenvolvedor |

## 🔧 Configurações de Build

As configurações de build estão no `package.json` na seção `build`:

- **appId**: `com.pje.busca-comunicacao`
- **productName**: Busca PJE
- **Instalador**: NSIS (Windows)
- **Arquiteturas**: x64 e ia32 (32-bit)

## 📝 Customização

### Alterar Ícone

1. Substitua o arquivo em `assets/icon.png` (256x256 ou superior)
2. Para Windows, adicione também `assets/icon.ico`
3. Rebuild a aplicação

### Alterar Informações

Edite o `package.json`:
- `name`: Nome interno do pacote
- `version`: Versão da aplicação
- `description`: Descrição
- `author`: Seu nome/empresa

## 🌐 API

A aplicação consulta a API:
```
https://comunicaapi.pje.jus.br/api/v1/comunicacao
```

**Parâmetros suportados:**
- `numeroProcesso`
- `nomeParte`
- `nomeAdvogado`
- `dataDisponibilizacaoInicio` (formato: YYYY-MM-DD)
- `dataDisponibilizacaoFim` (formato: YYYY-MM-DD)

## 🛡️ Segurança

- ✓ Context Isolation habilitado
- ✓ Node Integration desabilitado
- ✓ Web Security habilitado
- ✓ Remote Module desabilitado
- ✓ Instância única da aplicação

## 📊 Tamanho da Aplicação

- **Instalador**: ~70-100 MB
- **Instalado**: ~150-200 MB
- **Portable**: ~150 MB

## 🐛 Problemas Conhecidos

### Erro de CORS
Se encontrar erros de CORS ao consultar a API:
- Isso é normal em APIs que bloqueiam requisições do navegador
- A API pode exigir configurações específicas ou autenticação

### Bloqueio Geográfico
A API pode bloquear requisições de fora do Brasil (CloudFront).

## 📄 Licença

MIT

## 🤝 Suporte

Para problemas ou sugestões, abra uma issue no repositório.

---

**Desenvolvido com ❤️ usando Electron**
