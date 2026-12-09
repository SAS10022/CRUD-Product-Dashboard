import { useState } from "react";
import Modal from "./Modal";
import ProductDetails from "./ProductDetails";
import ProductForm from "./ProductForm";

function ProductCard({ product, onUpdate, onDelete, categories }) {
  const [modalType, setModalType] = useState("");
  const [deleteError, setDeleteError] = useState("");
  const [deleting, setDeleting] = useState(false);

  function closeModal() {
    setModalType("");
    setDeleteError("");
  }

  function handleView() {
    setModalType("view");
  }

  function handleEdit() {
    setModalType("edit");
  }

  function handleAskToDelete() {
    setModalType("delete");
  }

  async function handleUpdate(formData) {
    await onUpdate(product.id, formData);
    closeModal();
  }

  async function handleDelete() {
    setDeleting(true);
    setDeleteError("");

    try {
      await onDelete(product.id);
    } catch (error) {
      setDeleteError(error.message || "Could not delete the product.");
      setDeleting(false);
    }
  }

  return (
    <>
      <article className="card">
        <div className="card-img">
          <img src={product.image} alt={product.title} />
        </div>
        <div className="card-body">
          <p className="muted">{product.category}</p>
          <h3>{product.title}</h3>
          <p className="price">${Number(product.price).toFixed(2)}</p>
        </div>
        <div className="card-actions">
          <button className="btn" onClick={handleView}>
            View
          </button>
          <button className="btn" onClick={handleEdit}>
            Edit
          </button>
          <button
            className="btn btn-danger-ghost"
            onClick={handleAskToDelete}
          >
            Delete
          </button>
        </div>
      </article>

      {modalType === "view" && (
        <Modal title="Product details" onClose={closeModal}>
          <ProductDetails product={product} />
        </Modal>
      )}

      {modalType === "edit" && (
        <Modal title="Edit product" onClose={closeModal}>
          <ProductForm
            initialData={product}
            categories={categories}
            submitText="Save changes"
            onSubmit={handleUpdate}
            onCancel={closeModal}
          />
        </Modal>
      )}

      {modalType === "delete" && (
        <Modal title="Delete product" onClose={closeModal}>
          <p>Are you sure you want to delete “{product.title}”?</p>
          {deleteError && <p className="form-error">{deleteError}</p>}
          <div className="actions">
            <button className="btn" onClick={closeModal}>
              Cancel
            </button>
            <button
              className="btn btn-danger"
              onClick={handleDelete}
              disabled={deleting}
            >
              {deleting ? "Deleting..." : "Delete"}
            </button>
          </div>
        </Modal>
      )}
    </>
  );
}

export default ProductCard;
