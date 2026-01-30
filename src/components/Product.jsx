import { FaStar, FaStarHalfAlt, FaRegStar } from "react-icons/fa";

export default function Product({ product, onDelete }) {
  const finalPrice = (
    product.price.preu *
    (1 - product.price.discount / 100)
  ).toFixed(2);

  const fullStars = Math.floor(product.score / 2);
  const halfStar = product.score % 2 !== 0;
  const emptyStars = 5 - fullStars - (halfStar ? 1 : 0);

  return (
    <article className="product-tile">
      <img src={`/img/${product.image}`} alt={product.name} />
      <h3>{product.name}</h3>
      <h4>Origin: {product.origin}</h4>
      <h4>Pairing: {product.characteristics.pairing}</h4>
      <h4>Age: {product.characteristics.age}</h4>
      <h4>Fat Content: {product.characteristics["fat-content"]}%</h4>
      <div className="item-price">
        Price: <span className="item-price__old">${product.price.preu}</span>
        <span className="item-price__new">€{finalPrice}</span>
        <span className="item-price__badge">{product.price.discount}%</span>
      </div>
      <div className="scoreline">
        {Array(fullStars)
          .fill(0)
          .map((_, i) => (
            <i key={`full-${i}`} className="fa-solid fa-star score-on"></i>
          ))}
        {halfStar && <i className="fa-solid fa-star-half-stroke score-on"></i>}
        {Array(emptyStars)
          .fill(0)
          .map((_, i) => (
            <i key={`empty-${i}`} className="fa-regular fa-star"></i>
          ))}
      </div>
      <button className="btn-action" onClick={() => onDelete(product.id)}>
        Delete
      </button>
    </article>
  );
}
