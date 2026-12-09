function ProductDetails({ product }) {
  return (
    <div className="details">
      <div className="card-img details-img">
        <img src={product.image} alt={product.title} />
      </div>
      <div>
        <p className="muted">{product.category}</p>
        <h3>{product.title}</h3>
        <p className="price">${Number(product.price).toFixed(2)}</p>
        <p>{product.description}</p>
        {product.rating && (
          <p className="muted">
            Rating: {product.rating.rate} / 5 ({product.rating.count} reviews)
          </p>
        )}
      </div>
    </div>
  );
}

export default ProductDetails;
