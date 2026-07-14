import  Header  from "../componentes/Header/Header";
import  Footer  from "../componentes/Footer/Footer";
import { Outlet } from "react-router-dom";

export function Layout() {
    return (
        <div>
            <Header />
            <main>
                <Outlet />
            </main>
            <Footer />
        </div>);
}

