function ProductList({ loading, error, onRetry, isEmpty, children }) {
  if (loading) {
    return (
      <div className="status">
        <p>Loading products…</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="status status-error">
        <p>Could not load products. {error}</p>
        <button className="btn" onClick={onRetry}>
          Try again
        </button>
      </div>
    );
  }

  if (isEmpty) {
    return (
      <div className="status">
        <p>No products found.</p>
      </div>
    );
  }

  return <section className="grid">{children}</section>;
}

export default ProductList;
