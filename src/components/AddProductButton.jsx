import { useState } from "react";
import Modal from "./reusable/Modal";
import ProductForm from "./product/ProductForm";

function AddProductButton({ onCreate, categories }) {
  const [isOpen, setIsOpen] = useState(false);

  async function handleSubmit(formData) {
    await onCreate(formData);
    setIsOpen(false);
  }

  return (
    <>
      <button className="btn btn-primary" onClick={() => setIsOpen(true)}>
        Add product
      </button>

      {isOpen && (
        <Modal title="Add product" onClose={() => setIsOpen(false)}>
          <ProductForm
            submitText="Add product"
            categories={categories}
            onSubmit={handleSubmit}
            onCancel={() => setIsOpen(false)}
          />
        </Modal>
      )}
    </>
  );
}

export default AddProductButton;
