import { useState } from "react";
import CategorySelect from "../reusable/CategorySelect";

function ProductForm({
  initialData,
  submitText,
  onSubmit,
  onCancel,
  categories = [],
}) {
  const [title, setTitle] = useState(initialData?.title || "");
  const [price, setPrice] = useState(
    initialData ? String(initialData.price) : "",
  );
  const [category, setCategory] = useState(initialData?.category || "");
  const [description, setDescription] = useState(
    initialData?.description || "",
  );
  const [image, setImage] = useState(initialData?.image || "");
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();

    const newErrors = {};
    if (!title.trim()) newErrors.title = "Enter a product title.";
    if (
      !price.trim() ||
      !Number.isFinite(Number(price)) ||
      Number(price) <= 0
    ) {
      newErrors.price = "Enter a valid price greater than zero. Starting from 0.01";
    }
    if (!category) newErrors.category = "Choose a category.";
    if (!description.trim()) newErrors.description = "Enter a description.";
    if (!image.trim()) newErrors.image = "Enter an image URL.";
    else {
      try {
        new URL(image);
      } catch {
        newErrors.image = "Enter a valid image URL.";
      }
    }

    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    const product = {
      title: title.trim(),
      price: Number(price),
      category,
      description: description.trim(),
      image: image.trim(),
    };

    setSaving(true);
    try {
      await onSubmit(product);
    } catch (error) {
      setErrors({ submit: error.message || "Could not save the product." });
      setSaving(false);
    }
  }

  return (
    <form className="form" onSubmit={handleSubmit}>
      <label className="field">
        <span>Title</span>
        <input
          value={title}
          onChange={(event) => setTitle(event.target.value)}
        />
        {errors.title && <small>{errors.title}</small>}
      </label>

      <div className="row">
        <label className="field">
          <span>Price (USD)</span>
          <input
            type="number"
            min="0.01"
            step="0.01"
            value={price}
            onChange={(event) => setPrice(event.target.value)}
          />
          {errors.price && <small>{errors.price}</small>}
        </label>

        <label className="field">
          <span>Category</span>
          <CategorySelect
            name="category"
            label="Category"
            categories={categories}
            value={category}
            onChange={(event) => setCategory(event.target.value)}
            emptyValue=""
            emptyLabel="Choose a category"
          />
          {errors.category && <small>{errors.category}</small>}
        </label>
      </div>

      <label className="field">
        <span>Image URL</span>
        <input
          type="url"
          value={image}
          onChange={(event) => setImage(event.target.value)}
        />
        {errors.image && <small>{errors.image}</small>}
      </label>

      <label className="field">
        <span>Description</span>
        <textarea
          rows={4}
          value={description}
          onChange={(event) => setDescription(event.target.value)}
        />
        {errors.description && <small>{errors.description}</small>}
      </label>

      {errors.submit && <p className="form-error">{errors.submit}</p>}

      <div className="actions">
        <button
          type="button"
          className="btn"
          onClick={onCancel}
          disabled={saving}
        >
          Cancel
        </button>
        <button type="submit" className="btn btn-primary" disabled={saving}>
          {saving ? "Saving..." : submitText}
        </button>
      </div>
    </form>
  );
}

export default ProductForm;
