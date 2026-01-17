import './ProductCard.css';

function ProductCard({ product }) {
  return (
    <div className='card'>
      <div className='imageWrapper'>
        <img src={product.image} alt={product.name} />
      </div>

      <div className='info'>
        <h3 className='name'>{product.name}</h3>
        <p className='price'>${product.price}</p>
        {product.rating && (
          <p className='rating'>⭐{product.rating}</p>
        )}
        <button className='button'>Agregar al carrito</button>
      </div>
    </div>
  );
}

export default ProductCard;
