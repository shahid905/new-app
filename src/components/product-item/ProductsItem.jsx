import './productsitems.css'
export default function ProductsItem({ product }) {
  return (
    <div className="product-card">
      <div className="product-image">
        <img src={product.image} alt={product.title} />
      </div>

      <div className="product-info">
        <span className="category">{product.category}</span>

        <h3 className="title">{product.title}</h3>

        <p className="description">
          {product.description.substring(0, 100)}...
        </p>

        <div className="rating">
          ⭐ {product.rating.rate} ({product.rating.count} Reviews)
        </div>

        <div className="footer">
          <h2 className="price">${product.price}</h2>

          <button>Add to Cart</button>
        </div>
      </div>
    </div>
  );
}