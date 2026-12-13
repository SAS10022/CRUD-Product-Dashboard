
import axios from "axios";

const api = axios.create({
  baseURL: "https://fakestoreapi.com",
});


export async function getProducts() {
  const response = await api.get("/products");
  return response.data;
}


export async function getProduct(id) {
  const response = await api.get(`/products/${id}`);
  return response.data;
}


export async function getCategories() {
  const response = await api.get("/products/categories");
  return response.data;
}


export async function createProduct(product) {
  const response = await api.post("/products", product);
  return response.data;
}


export async function updateProduct(id, product) {
  const response = await api.put(`/products/${id}`, product);
  return response.data;
}


export async function deleteProduct(id) {
  const response = await api.delete(`/products/${id}`);
  return response.data;
}
