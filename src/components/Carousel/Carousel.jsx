import { useEffect, useState } from 'react';
import './Carousel.css';

const images = [
  {
    id: 1,
    url: '/images/banner1.png',
    alt: 'Promoción 1',
  },
  {
    id: 2,
    url: '/images/banner2.png',
    alt: 'Promoción 2',
  },
  {
    id: 3,
    url: '/images/banner3.png',
    alt: 'Promoción 3',
  },
];

function Carousel() {
  const [indexActual, setIndexActual] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndexActual((prev) =>
        prev === images.length - 1 ? 0 : prev + 1
      );
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="carousel">
      <div
            className="carousel-track"
            style={{ transform: `translateX(-${indexActual * 100}%)` }}>
            {images.map((image) => (
                <img
                    key={image.id}
                    src={image.url}
                    alt={image.alt}
                    className="carousel-image"
                />))}
        </div>

      <div className="controls">
        {images.map((_, index) => (
          <button
            key={index}
            className={index === indexActual ? "active" : ""}
            onClick={() => setIndexActual(index)}
          />
        ))}
      </div>
    </section>
  );
}

export default Carousel;
