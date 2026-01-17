import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar/Navbar";
import Categories from "../components/Categories/Categories";
import Footer from "../components/Footer/Footer";
import './MainLayout.css';

function MainLayout() {
    return (
        <>
            <header>
                <Navbar />
            </header>
            <div className="categorias">
                <Categories />
            </div>

            <main>
                <Outlet />
            </main>
            
            <footer>
                <Footer />
            </footer>
        </>
    )
}

export default MainLayout;