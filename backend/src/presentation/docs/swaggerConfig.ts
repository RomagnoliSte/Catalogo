export const swaggerDocument = {
  openapi: "3.0.0",
  info: {
    title: "Catálogo Peças API",
    version: "1.0.0",
    description:
      "API REST intermediária para o Catálogo Digital de Autopeças. Implementada com Clean Architecture, SOLID e suporte a múltiplos provedores externos de dados intercambiáveis (DummyJSON, FakeStore e futura API).",
  },
  servers: [
    {
      url: "/api",
      description: "Servidor Local da API",
    },
  ],
  components: {
    securitySchemes: {
      bearerAuth: {
        type: "http",
        scheme: "bearer",
        bearerFormat: "JWT",
      },
    },
    schemas: {
      Product: {
        type: "object",
        properties: {
          id: { type: "string" },
          title: { type: "string" },
          price: { type: "number" },
          category: { type: "string" },
          brand: { type: "string" },
          thumbnail: { type: "string" },
          images: { type: "array", items: { type: "string" } },
          rating: { type: "number" },
          application: { type: "string" },
          referenceCode: { type: "string" },
          quantity: { type: "number" },
          unit: { type: "string" },
          available: { type: "boolean" },
          description: { type: "string" },
          compatibleVehicles: {
            type: "array",
            items: {
              type: "object",
              properties: {
                make: { type: "string" },
                model: { type: "string" },
                engine: { type: "string" },
                yearRange: { type: "string" },
              },
            },
          },
        },
      },
      LoginRequest: {
        type: "object",
        required: ["login", "password"],
        properties: {
          login: { type: "string", example: "cliente@autopecas.com.br" },
          password: { type: "string", example: "auto123" },
        },
      },
    },
  },
  paths: {
    "/products": {
      get: {
        summary: "Lista produtos com filtros, pesquisa e paginação",
        parameters: [
          {
            name: "search",
            in: "query",
            schema: { type: "string" },
            description: "Busca por título, código ou marca",
          },
          {
            name: "category",
            in: "query",
            schema: { type: "string" },
            description: "Grupo de autopeças (ex: Freios)",
          },
          {
            name: "brand",
            in: "query",
            schema: { type: "string" },
            description: "Fabricante (ex: Fras-le, MAHLE)",
          },
          {
            name: "vehicleMake",
            in: "query",
            schema: { type: "string" },
            description: "Montadora (ex: Volkswagen)",
          },
          {
            name: "vehicleModel",
            in: "query",
            schema: { type: "string" },
            description: "Modelo do carro (ex: Gol)",
          },
          {
            name: "vehicleEngine",
            in: "query",
            schema: { type: "string" },
            description: "Motorização (ex: 1.6)",
          },
          {
            name: "vehicleYear",
            in: "query",
            schema: { type: "string" },
            description: "Ano do veículo (ex: 2014)",
          },
          {
            name: "sortBy",
            in: "query",
            schema: {
              type: "string",
              enum: ["relevance", "price_asc", "price_desc", "name"],
            },
          },
          {
            name: "page",
            in: "query",
            schema: { type: "integer", default: 1 },
          },
          {
            name: "limit",
            in: "query",
            schema: { type: "integer", default: 20 },
          },
        ],
        responses: {
          200: {
            description: "Lista paginada de produtos com categorias e marcas",
          },
        },
      },
    },
    "/products/{id}": {
      get: {
        summary: "Obtém detalhes de um produto por ID",
        parameters: [
          {
            name: "id",
            in: "path",
            required: true,
            schema: { type: "string" },
          },
        ],
        responses: {
          200: { description: "Detalhes do produto" },
          404: { description: "Produto não encontrado" },
        },
      },
    },
    "/products/categories": {
      get: {
        summary: "Lista todas as categorias/grupos de autopeças",
        responses: {
          200: { description: "Lista de nomes de categorias" },
        },
      },
    },
    "/products/brands": {
      get: {
        summary: "Lista todas as marcas/fabricantes",
        responses: {
          200: { description: "Lista de nomes de fabricantes" },
        },
      },
    },
    "/products/vehicles": {
      get: {
        summary: "Lista opções de veículos para aplicação veicular",
        responses: {
          200: { description: "Árvore de montadoras, modelos, motores e anos" },
        },
      },
    },
    "/auth/login": {
      post: {
        summary: "Autentica um usuário e retorna token JWT",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/LoginRequest" },
            },
          },
        },
        responses: {
          200: { description: "Login realizado com sucesso" },
          401: { description: "Credenciais inválidas" },
        },
      },
    },
    "/auth/me": {
      get: {
        summary: "Obtém o perfil do usuário autenticado atual",
        security: [{ bearerAuth: [] }],
        responses: {
          200: { description: "Dados do usuário autenticado" },
          401: { description: "Não autorizado" },
        },
      },
    },
  },
};
