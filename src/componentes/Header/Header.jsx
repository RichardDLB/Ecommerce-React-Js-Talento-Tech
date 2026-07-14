import style from "./Header.module.css";
import Navbar from "../Navbar/Navbar";
function Header() {
    return (
        <header >
            <Navbar />
            <h1 className={style.h1}>La Gran Esquina del PVC</h1>
        </header>
    );
}

export default Header;