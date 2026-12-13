import { useEffect, useState } from "react";
import {
  getProducts,
  getCategories,
  createProduct,
  updateProduct,
  deleteProduct,
} from "../../api/productsApi";
import CategorySelect from "../reusable/CategorySelect";
import AddProductButton from "../AddProductButton";
import ProductList from "./ProductList";
import ProductCard from "./ProductCard";

function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [searchText, setSearchText] = useState("");
  const [category, setCategory] = useState("all");
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");
  const [categories, setCategories] = useState([]);

  async function loadProducts() {
    setLoading(true);
    setErrorMessage("");

    try {
      const productList = await getProducts();
      setProducts(productList);
    } catch (error) {
      setErrorMessage(error.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadProducts();

    async function loadCategories() {
      try {
        const categoryList = await getCategories();
        setCategories(categoryList || []);
      } catch (error) {
        console.error("Could not load categories:", error);
        setCategories([]);
      }
    }

    loadCategories();
  }, []);

  async function addProduct(product) {
    const savedProduct = await createProduct(product);

    const newProduct = {
      ...product,
      ...(savedProduct || {}),
      id: savedProduct?.id || Date.now(),
    };

    setProducts((currentProducts) => [
      newProduct,
      ...currentProducts,
    ]);
  }

  async function editProduct(id, changes) {
    const updatedProduct = await updateProduct(id, changes);

    setProducts((currentProducts) =>
      currentProducts.map((product) =>
        String(product.id) === String(id)
          ? { ...product, ...changes, ...(updatedProduct || {}) }
          : product
      )
    );
  }

  async function handleDeleteProduct(id) {
    await deleteProduct(id);

    setProducts((currentProducts) =>
      currentProducts.filter(
        (product) => String(product.id) !== String(id)
      )
    );
  }

  const filteredProducts = products.filter((product) => {
    const titleMatches = product.title
      .toLowerCase()
      .includes(searchText.toLowerCase().trim());

    const categoryMatches =
      category === "all" || product.category === category;

    return titleMatches && categoryMatches;
  });

  return (
    <main className="page">
      <header className="page-head">
        <h1>Products</h1>
      </header>

      <div className="toolbar">
        <input
          type="search"
          placeholder="Search by title"
          value={searchText}
          onChange={(event) => setSearchText(event.target.value)}
        />

        <CategorySelect
          label="Filter by category"
          categories={categories}
          value={category}
          onChange={(event) => setCategory(event.target.value)}
          emptyValue="all"
          emptyLabel="All categories"
        />

        <AddProductButton
          onCreate={addProduct}
          categories={categories}
        />
      </div>

      <ProductList
        loading={loading}
        error={errorMessage}
        onRetry={loadProducts}
        isEmpty={filteredProducts.length === 0}
      >
        {filteredProducts.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            categories={categories}
            onUpdate={editProduct}
            onDelete={handleDeleteProduct}
          />
        ))}
      </ProductList>
    </main>
  );
}

export default ProductsPage;
