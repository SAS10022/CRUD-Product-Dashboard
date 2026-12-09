import { useEffect, useState } from "react";
import { productsApi } from "../api/productsApi";

function ProductDetails({ product }) {
  const [details, setDetails] = useState(null);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    async function loadDetails() {
      try {
        const latestProduct = await productsApi.get(product.id);
        setDetails(latestProduct);
      } catch (error) {
        setErrorMessage(error.message);
      } finally {
        setLoading(false);
      }
    }

    loadDetails();
  }, [product.id]);

  return loading && !details ? (
    <p>Loading product details...</p>
  ) : errorMessage && !details ? (
    <p className="form-error">Could not load details: {errorMessage}</p>
  ) : (
    <div className="details">
      <div className="card-img details-img">
        <img src={details.image} alt={details.title} />
      </div>
      <div>
        <p className="muted">{details.category}</p>
        <h3>{details.title}</h3>
        <p className="price">${Number(details.price).toFixed(2)}</p>
        <p>{details.description}</p>
        {details.rating && (
          <p className="muted">
            Rating: {details.rating.rate} / 5 ({details.rating.count} reviews)
          </p>
        )}
        {loading && <p className="muted">Loading details...</p>}
        {errorMessage && (
          <p className="form-error">Could not refresh details: {errorMessage}</p>
        )}
      </div>
    </div>
  );
}

export default ProductDetails;
