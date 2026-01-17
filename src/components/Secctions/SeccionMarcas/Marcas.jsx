import './Marcas.css';

const marcas = [
  'images/ejemplo2.png',
  'images/ejemplo2.png',
  'images/ejemplo2.png',
  'images/ejemplo2.png',
  'images/ejemplo2.png',
];

function MarcasDestacadas () {
  return (
    <section className='sectionMar'>
      <h2>Nuestras marcas</h2>

      <div className='carouselMar'>
        <div className='trackMar'>
          {[...marcas, ...marcas].map((logo, index) => (
            <img key={index} src={logo} alt="Marca" />
          ))}
        </div>
      </div>
    </section>
  );
}

export default MarcasDestacadas;
