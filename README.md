# Catálogo Digital de Autopeças

Aplicação Full Stack desenvolvida para vendedores externos, clientes e representantes comerciais consultarem peças, verificarem aplicações veiculares, visualizarem estoque e preços, alternarem modos de exibição em tempo real.

O projeto foi construído seguindo princípios de **Clean Architecture**, **SOLID**, **Design Systems** e **Separation of Concerns**, seguindo aos designs do Figma para resoluções **Desktop**, **Tablet** e **Mobile**.

---

## Tecnologias Utilizadas

### Frontend

- **React 18** & **TypeScript** (Strict Mode ativado).
- **Vite** para build ultrarrápido e bundling otimizado.
- **React Router Dom 7** para gerenciamento de rotas e rotas protegidas.
- **CSS Modules** & **CSS Variables** para tokens de design e temas.
- **Dark Mode & Light Mode**: suporte nativo a temas com alternância em tempo real e persistência.
- **Lucide React** para iconografia leve e semântica.
- **Axios** com interceptors para tokens JWT e tratamento centralizado de erros.
- **Vitest** para testes unitários de formatadores e utilitários.

### Backend

- **Node.js** & **TypeScript** (Strict Mode e NodeNext).
- **Express** com arquitetura em camadas.
- **Zod** para validação estrita de esquemas e variáveis de ambiente.
- **Helmet** para segurança HTTP e cabeçalhos de proteção.
- **CORS** configurável por ambiente.
- **Pino** & **Pino Pretty** para logging estruturado e higienização de credenciais/segredos.
- **JWT (jsonwebtoken)** & **bcryptjs** para autenticação e hash seguro de senhas.
- **Swagger / OpenAPI** disponível interativamente em `/api/docs`.
- **Vitest** para testes unitários de casos de uso e helpers.

---

## Arquitetura e Princípios SOLID

A aplicação foi estruturada como um **Monorepo com NPM Workspaces** (`backend` e `frontend`), garantindo independência total de dependências e builds.

### Backend (Clean Architecture & SOLID)

```
backend/src/
├── config/             # Validação com Zod de env vars
├── domain/             # Entidades puras (Product, User, Vehicle) e contratos (IProductProvider)
├── application/        # Casos de uso de negócio (GetProducts, Authenticate, GetCategories, etc.)
├── infrastructure/     # Provedores externos (DummyJSON, FakeStore), Auth JWT, Pino Logger
└── presentation/       # Controllers Express, Middlewares (Auth, Error), Rotas, Swagger
```

- **S – Single Responsibility**: Cada classe e módulo tem uma responsabilidade única (controllers apenas tratam HTTP; use cases cuidam das regras de negócio; adapters consomem APIs externas).
- **O – Open/Closed**: Adicionar um novo provedor de dados (ex: API CICOM) requer apenas criar uma nova classe que implementa `IProductProvider` e registrá-la na `ProductProviderFactory`, sem alterar código existente.
- **L – Liskov Substitution**: `DummyJsonAdapter`, `FakeStoreAdapter` e qualquer futuro adapter podem ser substituídos sem que o restante da aplicação note diferença.
- **I – Interface Segregation**: O contrato `IProductProvider` possui métodos coesos e bem definidos.
- **D – Dependency Inversion**: Use cases dependem de abstrações (`IProductProvider`), não de implementações concretas externas.

### Camada de Adapters e Enriquecimento Automotivo

Como as APIs públicas gratuitas (`DummyJSON` e `FakeStore`) disponibilizam catálogos genéricos (eletrônicos, cosméticos ou itens sortidos), os adapters:

1. Consomem a API pública configurada (`PRODUCT_PROVIDER=dummyjson` ou `PRODUCT_PROVIDER=fakestore`).
2. Mapeiam e tratam falhas de rede com timeout seguro (`HTTP_TIMEOUT_MS`).
3. Aplicam o `AutoPartsCatalogEnricher`, normalizando os registros para o modelo canônico `Product` do catálogo de autopeças (códigos de referência `PD/82`, `OC 90`, marcas `FRAS-LE`, `MAHLE`, `TRW`, `NGK`, `Monroe` e compatibilidade veicular com a linha Gol/Voyage/Saveiro 1.6).
4. O Frontend **NUNCA** acessa APIs externas diretamente — consome exclusivamente a API Node intermediária.

---

## 🎨 Funcionalidades de Interface (Frontend)

1. **Autenticação Demo**:
   - Tela de Login responsiva com split-screen em desktop, card centralizado em tablet e mobile.
   - Pré-configurada com credenciais de demonstração:
     - **Login:** `cliente@autopecas.com.br` (ou `cliente`) || **Login:** `vendedor@autopecas.com.br` (ou `vendedor`)
     - **Senha:** `auto123` || **Senha:** `auto123`
2. **Catálogo de Peças (Modo Completo)**:
   - Grid de cards com fotos, marcas, códigos, estoque (tags verde para disponível e vermelho para indisponível), preços em R$ e botão
   - Busca textual em tempo real por nome, marca ou código de referência.
   - Filtros de Aplicação Veicular encadeados (Montadora -> Modelo -> Motorização -> Ano) ou texto simples de busca.
   - Filtros por Grupo (Freios, Filtros, Ignição, Suspensão) e Fabricante com contadores dinâmicos.
   - Ordenação por Relevância, Menor Preço, Maior Preço e Nome A-Z.
3. **Catálogo de Peças (Modo Enxuto)**:
   - Modo projetado para apresentação no formato de "linha".
   - Lista minimalista com título, marca, estoque e etc.
4. **Tela de Exibição / Preferências do Catálogo**:
   - Seletores mestres: _Enxuto_ vs. _Completo_.
   - Switches granulares: Nome (bloqueado ON), Fabricante (ON/OFF), Cód. Referência (ON/OFF), Preço (ON/OFF), Estoque (ON/OFF), Foto (ON/OFF).
   - **Live Preview em Tempo Real**: demonstra imediatamente à direita ou abaixo como o catálogo será visto.
   - Detecção de _"Alterações não salvas"_ e persistência em `localStorage`.
5. **Detalhes da Peça**:
   - Galeria de imagens com indicador `1 / 1`.
   - Título, código de autopeça, estoque e descrição técnica.
   - Seção **Aplicação**: indicador de compatibilidade com o veículo filtrado (`Compatível com Gol 1.6 · 2014`) e tabela de veículos compatíveis e faixas de ano.
6. **Dark Mode & Light Mode**:
   - Alternância com um clique no ícone de Sol/Lua no topo.
   - Paleta escura de alto contraste refinada com variáveis CSS sem quebras de layout.

---

## 📂 Estrutura de Pastas

```
CALOGO/
├── backend/
│   ├── src/
│   │   ├── config/             # Configurações de ambiente validadas com Zod
│   │   ├── domain/             # Entidades (Product, User, Vehicle) e contratos
│   │   ├── application/        # Use cases (GetProducts, AuthenticateUser, etc.)
│   │   ├── infrastructure/     # Adapters (DummyJSON, FakeStore), Auth JWT, Pino Logger
│   │   ├── presentation/       # Controllers, Middlewares, Rotas, Swagger
│   │   ├── app.ts              # Configuração do Express
│   │   └── server.ts           # Inicialização do servidor
│   ├── tests/                  # Testes unitários do backend
│   ├── .env.example
│   ├── tsconfig.json
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── app/                # App.tsx, router.tsx, providers.tsx
│   │   ├── components/
│   │   │   ├── common/         # Button, Input, Select, ToggleSwitch, Badge, Stepper, Modal, etc.
│   │   │   ├── layout/         # Navbar, ContextHeader, StickyCartBar, MobileBottomNav
│   │   │   └── products/       # ProductCardGrid, ProductCardList, ProductFilterSidebar, etc.
│   │   ├── contexts/           # AuthContext, DisplayPreferencesContext, OrderContext, ThemeContext, VehicleContext
│   │   ├── pages/              # LoginPage, CatalogPage, ProductDetailPage, ExibicaoPage
│   │   ├── services/           # api.ts, authService.ts, productService.ts
│   │   ├── styles/             # variables.css (tokens Light & Dark), global.css
│   │   ├── types/              # Definições TypeScript
│   │   ├── utils/              # formatters.ts
│   │   ├── main.tsx
│   │   └── vite-env.d.ts
│   ├── tests/                  # Testes unitários do frontend
│   ├── .env.example
│   ├── vite.config.ts
│   ├── tsconfig.json
│   └── package.json
│
├── docs/                       # Arquivos e imagens de design de referência
├── package.json                # Monorepo NPM Workspaces
├── .gitignore
└── README.md
```

---

## ⚙️ Pré-requisitos e Instalação

### Requisitos:

- **Node.js** v20+ ou superior (recomendado v22+).
- **NPM** v10+ ou superior.

### 1. Clonar o Repositório e Instalar Dependências:

Na raiz do projeto:

```bash
npm install
```

### 2. Configurar Variáveis de Ambiente:

Copie os exemplos de ambiente:

```bash
# Backend
cp backend/.env.example backend/.env

# Frontend
cp frontend/.env.example frontend/.env
```

#### Variáveis do Backend (`backend/.env`):

```env
PORT=3001
NODE_ENV=development

# Escolha o provedor de produtos: "dummyjson" ou "fakestore" ou configure uma nova API
PRODUCT_PROVIDER=dummyjson

DUMMYJSON_BASE_URL=https://dummyjson.com
FAKESTORE_BASE_URL=https://fakestoreapi.reactbd.com
HTTP_TIMEOUT_MS=8000

CORS_ORIGIN=http://localhost:5173
JWT_SECRET=super_secret_jwt_key_aupecas
JWT_EXPIRES_IN=24h
```

#### Variáveis do Frontend (`frontend/.env`):

```env
VITE_API_URL=http://localhost:3001/api
```

---

## 🏃 Como Executar a Aplicação

### Executar Backend e Frontend Simultaneamente:

Na raiz do projeto:

```bash
npm run dev
```

### Ou Executar em Terminais Separados:

- **Backend:**

  ```bash
  npm run dev:backend
  ```

  _(Acessível em `http://localhost:3001` - Documentação Swagger em `http://localhost:3001/api/docs`)_

- **Frontend:**
  ```bash
  npm run dev:frontend
  ```
  _(Acessível no navegador em `http://localhost:5173`)_

---

## 🔄 Como Alternar o Provedor de Produtos

Para alternar entre **DummyJSON** e **FakeStore**:

1. Abra o arquivo `backend/.env`.
2. Altere o valor de `PRODUCT_PROVIDER`:

   ```env
   # Para utilizar DummyJSON:
   PRODUCT_PROVIDER=dummyjson

   # Para utilizar FakeStore:
   PRODUCT_PROVIDER=fakestore
   ```

3. Se no **.env** o `ENRICH_WITH_AUTO_PARTS=true` - dados canônicos de Autopeças/Oficinas serão carregados para uma experiência mais realista.

4. Reinicie o backend. Os adapters normalizam os dados para o mesmo formato canônico sem qualquer impacto no frontend!

---

## 🔌 Como Adicionar um Novo Provedor de Dados (Futura API CICOM)

Pelo padrão **Adapter** e ao princípio **Open/Closed**:

1. Crie uma classe dentro de `backend/src/infrastructure/providers/` implementando a interface `IProductProvider`:

   ```typescript
   import { IProductProvider } from "../../domain/providers/IProductProvider.js";
   import {
     Product,
     ProductQueryParams,
     ProductListResponse,
   } from "../../domain/entities/Product.js";

   export class CicomApiAdapter implements IProductProvider {
     public readonly name = "cicom";

     async getProducts(
       params: ProductQueryParams,
     ): Promise<ProductListResponse> {
       // Consome a API própria da CICOM
       // Retorna a lista normalizada no modelo Product
     }

     async getProductById(id: string): Promise<Product | null> {
       // Busca o produto pelo ID na API CICOM
     }

     // Implemente getCategories, getBrands e getVehicles
   }
   ```

2. Registre o novo adaptador no switch de `backend/src/infrastructure/providers/ProductProviderFactory.ts`:
   ```typescript
   case 'cicom':
     this.instance = new CicomApiAdapter();
     break;
   ```
3. Configure `PRODUCT_PROVIDER=cicom` no `.env`. Nenhuma linha do frontend precisará ser alterada!

---

## 🧪 Como Executar os Testes

Execute a suíte de testes de ambos os pacotes:

```bash
npm run test
```

Ou execute individualmente:

```bash
# Testes unitários do Backend (Regras de negócio, Use Cases, Filters)
npm run test:backend

# Testes unitários do Frontend (Formatadores, Util)
npm run test:frontend
```

---
