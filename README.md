# 🔐 CyberPass — Gerador de Senhas Fortes

Um projeto full-stack profissional de geração de senhas seguras com interface cyberpunk moderna.

![Stack](https://img.shields.io/badge/React-18-61DAFB?style=flat-square&logo=react)
![Stack](https://img.shields.io/badge/Vite-5-646CFF?style=flat-square&logo=vite)
![Stack](https://img.shields.io/badge/TailwindCSS-3-06B6D4?style=flat-square&logo=tailwindcss)
![Stack](https://img.shields.io/badge/Express-4-000000?style=flat-square&logo=express)
![Stack](https://img.shields.io/badge/Node.js-20+-339933?style=flat-square&logo=node.js)

---

## 🚀 Como Iniciar o Projeto

### Pré-requisitos
- Node.js 18+ instalado ([nodejs.org](https://nodejs.org))
- npm (vem junto com o Node.js)

### Instalação

```bash
# 1. Instalar dependências do backend
cd backend
npm install

# 2. Instalar dependências do frontend
cd ../frontend
npm install
```

### Executando

Abra **dois terminais** separados:

```bash
# Terminal 1 — Backend (porta 3001)
cd backend
npm run dev

# Terminal 2 — Frontend (porta 5173)
cd frontend
npm run dev
```

Acesse: **http://localhost:5173**

---

## 📁 Estrutura de Pastas

```
app.senhas/
├── frontend/                    # Aplicação React (interface)
│   ├── src/
│   │   ├── components/          # Componentes visuais reutilizáveis
│   │   │   ├── CyberBackground  # Fundo animado cyberpunk
│   │   │   ├── Header           # Cabeçalho com logo
│   │   │   ├── PasswordDisplay  # Exibição da senha + botões
│   │   │   ├── PasswordOptions  # Configurações de geração
│   │   │   ├── StrengthMeter    # Barra de força da senha
│   │   │   ├── PasswordHistory  # Histórico de senhas
│   │   │   └── Toast            # Notificações elegantes
│   │   ├── hooks/               # Hooks customizados (lógica)
│   │   ├── services/            # Comunicação com o backend
│   │   ├── utils/               # Funções utilitárias
│   │   ├── App.jsx              # Componente raiz
│   │   └── main.jsx             # Ponto de entrada
│   └── ...config files
│
├── backend/                     # Servidor API (processamento)
│   ├── src/
│   │   ├── controllers/         # Recebe requisições HTTP
│   │   ├── services/            # Lógica de negócio
│   │   ├── routes/              # Definição dos endpoints
│   │   └── middleware/          # Filtros de segurança
│   └── server.js                # Ponto de entrada do servidor
│
└── README.md                    # Este arquivo
```

---

## 📚 Explicações Educacionais

### O que cada tecnologia faz?

| Tecnologia | O que faz |
|-----------|-----------|
| **React** | Biblioteca para construir interfaces. Divide a tela em componentes reutilizáveis. |
| **Vite** | Ferramenta de build ultrarrápida. Serve os arquivos em dev e otimiza para produção. |
| **TailwindCSS** | Framework CSS utilitário. Em vez de escrever CSS, usa classes como `text-lg p-4 flex`. |
| **Framer Motion** | Biblioteca de animações para React. Torna tudo mais fluido e interativo. |
| **React Icons** | Coleção de ícones populares como componentes React. |
| **Node.js** | Runtime JavaScript no servidor. Permite rodar JS fora do navegador. |
| **Express** | Framework web para Node.js. Facilita criar APIs e servidores HTTP. |
| **Axios** | Cliente HTTP para fazer requisições do frontend para o backend. |

### Como o React funciona?

React é baseado em 3 conceitos principais:

1. **Componentes**: Pedaços reutilizáveis da interface. Cada componente é uma função que retorna JSX (HTML dentro do JavaScript).

2. **Estado (State)**: Dados que, ao mudar, fazem o componente se re-renderizar automaticamente. Criado com `useState()`.

3. **Virtual DOM**: React mantém uma cópia virtual da página. Quando algo muda, compara as diferenças e atualiza apenas o necessário no DOM real.

```jsx
// Exemplo simples de componente com estado
function Contador() {
  const [count, setCount] = useState(0);
  return <button onClick={() => setCount(count + 1)}>Cliques: {count}</button>;
}
```

### O que é API?

**API (Application Programming Interface)** é um contrato de comunicação entre sistemas.

Neste projeto, a API é um conjunto de URLs (endpoints) que o frontend pode acessar:
- `POST /api/password/generate` → Gera uma nova senha
- `GET /api/password/health` → Verifica se o servidor está ativo

### Como o frontend conversa com o backend?

```
[Usuário] → clica "Gerar"
    ↓
[React] → chama api.generatePassword(options)
    ↓
[Axios] → faz POST HTTP para /api/password/generate
    ↓
[Vite Proxy] → redireciona para localhost:3001
    ↓
[Express] → recebe a requisição
    ↓
[Controller] → extrai as opções
    ↓
[Service] → gera a senha com crypto.randomBytes()
    ↓
[Express] → retorna JSON com a senha
    ↓
[Axios] → recebe a resposta
    ↓
[React] → atualiza o estado → re-renderiza a interface
    ↓
[Usuário] → vê a nova senha na tela
```

### Geração aleatória segura

⚠️ **NUNCA use `Math.random()` para senhas!**

`Math.random()` usa um PRNG (Pseudo-Random Number Generator) que é **previsível**. Um atacante poderia descobrir o padrão e prever as próximas senhas.

✅ **Usamos `crypto.randomBytes()`** que acessa o CSPRNG (Cryptographically Secure PRNG) do sistema operacional, gerando números **verdadeiramente aleatórios** e impossíveis de prever.

### O que é componentização?

Componentização é dividir a interface em pedaços independentes e reutilizáveis. Cada componente tem sua própria lógica e aparência.

**Benefícios:**
- Código organizado (cada arquivo = 1 responsabilidade)
- Fácil manutenção (muda um sem afetar outros)
- Reutilização (usa o mesmo componente em vários lugares)

### O que é responsividade?

Responsividade é a capacidade da interface se adaptar a diferentes tamanhos de tela (celular, tablet, desktop).

Neste projeto usamos TailwindCSS com prefixos como `sm:`, `md:`, `lg:` para definir estilos diferentes por tamanho de tela.

### O que é estado no React?

Estado (state) é um dado gerenciado pelo React que, quando muda, causa uma re-renderização automática do componente. É criado com o hook `useState()`.

```jsx
const [senha, setSenha] = useState(''); // valor inicial vazio
setSenha('nova-senha'); // atualiza o estado → React re-renderiza
```

---

## 🔒 Práticas de Segurança

1. **crypto.randomBytes()** — Geração criptograficamente segura
2. **Helmet** — Headers HTTP de segurança
3. **CORS** — Controle de acesso entre origens
4. **Rate Limiting** — Prevenção contra abuso
5. **Sem armazenamento** — Senhas nunca são salvas em disco
6. **Validação** — Todos os inputs são validados no backend

---

## 📄 Licença

MIT — Livre para uso educacional e comercial.
