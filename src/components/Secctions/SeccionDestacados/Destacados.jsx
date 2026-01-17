import ProductCard from '../../ProductCard/ProductCard';
import './Destacados.css';

const Productos = [];

for (let i = 0; i < 10; i++) {
  Productos.push({
    id: i + 1,
    name: `Producto ${i + 1}`,
    price: (i + 1) * 100,
    image: '/images/ejemplo1.png',
  });
}

function ProductosDestacados () {
  return (
    <section className='sectionDes'>
      <h2>Productos destacados</h2>

      <div className='grid'>
        {Productos.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}

export default ProductosDestacados;
