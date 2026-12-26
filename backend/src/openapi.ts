export const openapi = {
  openapi: "3.0.3",
  info: { title: "Pokemon Card Shop API", version: "1.0.0" },
  paths: {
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