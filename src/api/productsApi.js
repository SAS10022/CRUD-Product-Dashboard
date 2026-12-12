

const BASE_URL = "https://fakestoreapi.com";

async function request(path, options = {}) {
  const response = await fetch(`${BASE_URL}${path}`, options);

  if (!response.ok) {
    throw new Error("Something went wrong!");
  }

  const responseText = await response.text();

  if (!responseText) {
    return null;
  }

  return JSON.parse(responseText);
}

export const productsApi = {
  async list() {
    return await request("/products");
  },

  async get(id) {
    return await request(`/products/${id}`);
  },

  async categories() {
    return await request("/products/categories");
  },

  async create(product) {
    return await request("/products", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(product),
    });
  },

  async update(id, product) {
    return await request(`/products/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(product),
    });
  },

  async remove(id) {
    return await request(`/products/${id}`, {
      method: "DELETE",
    });
  },
};
