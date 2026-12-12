function ProductList({ loading, error, onRetry, isEmpty, children }) {
  return (
    <>
      {loading && (
        <div className="status">
          <p>Loading products…</p>
        </div>
      )}

      {!loading && error && (
        <div className="status status-error">
          <p>Could not load products. {error}</p>
          <button className="btn" onClick={onRetry}>
            Try again
          </button>
        </div>
      )}

      {!loading && !error && isEmpty && (
        <div className="status">
          <p>No products found.</p>
        </div>
      )}

      {!loading && !error && !isEmpty && (
        <section className="grid">{children}</section>
      )}
    </>
  );
}

export default ProductList;
