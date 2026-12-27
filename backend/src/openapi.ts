export const openapi = {
  openapi: "3.0.3",
  info: { title: "Pokemon Card Shop API", version: "1.0.0" },
  components: {
    securitySchemes: {
      bearerAuth: { type: "http", scheme: "bearer" },
    },
  },
  paths: {
    "/api/auth/register": {
      post: {
        tags: ["Auth"],
        summary: "Create an account",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              example: { name: "Ash Ketchum", username: "ash", email: "ash@mail.com", password: "pikachu123!" },
            },
          },
        },
        responses: {
          201: { description: "Account created successfully!" },
          400: { description: "Something is missing or invalid" },
          409: { description: "Username or email is already taken"}
        },
      },
    },
    "/api/auth/login": {
      post: {
        tags: ["Auth"],
        summary: "Login",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              example: { login: "ash", password: "pikachu123!" }
            },
          },
        },
        responses: {
          200: { description: "Login success" },
          400: { description: "Login or password is missing" },
          401: { description: "Wrong login credentials"}
        },
      },
    },
    "/api/auth/refresh": {
      post: {
        tags: ["Auth"],
        summary: "Refresh token",
        responses : {
          200: { description: "New access token" },
          401: { description: "Not logged in, or session has expired" },
        }
      }
    },
    "/api/auth/logout": {
      delete: {
        tags: ["Auth"],
        summary: "Logout",
        responses : {
          200: { description: "Logout successful" },
        }
      }
    },
    "/api/auth/me": {
      get: {
        tags: ["Auth"],
        summary: "Get the logged-in user",
        security: [{ bearerAuth: [] }], // needs a token
        responses: {
          200: { description: "The logged-in user" },
          401: { description: "Not logged in" },
        },
      },
    },
    "/api/cards": {
      get: {
        tags: ["Cards"], // the group it appears under
        summary: "Get all cards, with optional filters",
        parameters: [
          { name: "name", in: "query", schema: { type: "string" }, },
          { name: "maxPrice", in: "query", schema: { type: "number" } },
          { name: "minPrice", in: "query", schema: {type: "number"} },
          { name: "type", in: "query", schema:{ type: "string", enum: ["single", "graded"]}},
        ],
        responses: {
          200: { description: "A list of cards" },
        },
      },
    },
    "/api/cards/{id}" : {
        get: {
            tags: ["Cards"],
            summary: "Get one card",
            parameters: [
                { name: "id", in: "path", required: true, schema: {type: "integer"}},
            ],
            responses: {
                200: { description: "One card"},
                404: { description: "Card not found"}
            }
        }
    }
  },
};