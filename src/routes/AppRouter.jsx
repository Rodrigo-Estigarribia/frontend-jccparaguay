import {Routes, Route} from 'react-router-dom';
import MainLayout from '../layouts/MainLayout';
import Home from '../pages/home';
import Perfil from '../pages/Perfil';
import Carrito from '../pages/Carrito';

function AppRouter() {
    return (
        <Routes>
            <Route element={<MainLayout />}>
                <Route path='/' element={<Home />} />
                <Route path='/perfil' element={<Perfil />} />
                <Route path='/carrito' element={<Carrito />} />
            </Route>
        </Routes>
    );
}

export default AppRouter;