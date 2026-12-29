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
    "/api/products": {
      get: {
        tags: ["Products"], // the group it appears under
        summary: "Get all products, with optional filters",
        parameters: [
          { name: "name", in: "query", schema: { type: "string" }, },
          { name: "maxPrice", in: "query", schema: { type: "number" } },
          { name: "minPrice", in: "query", schema: {type: "number"} },
          { name: "type", in: "query", schema:{ type: "string", enum: ["single", "graded", "booster"]}},
        ],
        responses: {
          200: { description: "A list of products" },
          400: { description: "minPrice or maxPrice is not a number" },
        },
      },
    },
    "/api/products/{id}" : {
        get: {
            tags: ["Products"],
            summary: "Get one product",
            parameters: [
                { name: "id", in: "path", required: true, schema: {type: "integer"}},
            ],
            responses: {
                200: { description: "One product"},
                400: { description: "id must be a number"},
                404: { description: "Product not found"}
            }
        }
    },
    "/api/cart": {
      get: {
        tags: ["Cart"],
        summary: "Get carts detail",
        security: [{ bearerAuth: [] }],
        responses: {
          200: { description: "Cart list" },
          401: { description: "Not logged in, or session has expired"}
        },
      },
    },
    "/api/cart/items": {
      post: {
        tags: ["Cart"],
        summary: "Add items into cart",
        security: [{ bearerAuth: [] }],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              example: { productId: 4, quantity: 1 }
            },
          },
        },
        responses : {
          201: { description: "Added to cart" },
          400: { description: "productId or quantity is not valid" },
          401: { description: "Not logged in, or session has expired" },
          404: { description: "Product not found" },
          409: { description: "Not enough stock"}
        }
      }
    },
    "/api/cart/items/{productId}": {
      patch: {
        tags: ["Cart"],
        summary: "Update card quantity in cart",
        security: [{ bearerAuth: [] }],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              example: { quantity: 2 }
            },
          },
        },
        parameters: [
          { name: "productId", in: "path", required: true, schema: { type: "integer" } },
        ],
        responses : {
          200: { description: "Quantity updated" },
          400: { description: "productId has must be a number"},
          401: { description: "Not logged in, or session has expired"},
          404: { description: "The card is not in your cart" },
          409: { description: "Not enough stock" },
        }
      },
      delete: {
        tags: ["Cart"],
        summary: "Remove card from cart",
        security: [{ bearerAuth: [] }],
        parameters: [
          { name: "productId", in: "path", required: true, schema: { type: "integer" } },
        ],
        responses : {
          200: { description: "Removed from cart"},
          400: { description: "productId has must be a number"},
          401: { description: "Not logged in, or session has expired"},
        }
      }
    },
  },
};