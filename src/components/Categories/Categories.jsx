import './Categories.css';

function Categories() {
    const categorias = ['Autos', 'ATV', 'UTV'];

    return (
        <div className='categoriesBar'>
            {categorias.map((categoria) => (
                <button key={categoria}>{categoria}</button>
            ))}
        </div>
    )
}

export default Categories;