const BASE_URL = "https://fakestoreapi.com";

async function request(path, options = {}) {
  const response = await fetch(`${BASE_URL}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
  });

  if (!response.ok) {
    throw new Error(`Request failed (${response.status})`);
  }

  const responseText = await response.text();
  if (!responseText) return null;
  return JSON.parse(responseText);
}

export const productsApi = {
  list: () => request("/products"),
  get: (id) => request(`/products/${id}`),
  categories: () => request("/products/categories"),
  create: (data) =>
    request("/products", { method: "POST", body: JSON.stringify(data) }),
  update: (id, data) =>
    request(`/products/${id}`, { method: "PUT", body: JSON.stringify(data) }),
  remove: (id) => request(`/products/${id}`, { method: "DELETE" }),
};
