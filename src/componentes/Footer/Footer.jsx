import Nosotros from "../Nosotros/Nosotros";
import styles from './Footer.module.css';
function Footer() {
    return (
        <footer style={{
            padding: "10px",
            textAlign: "center",
            marginTop: "20px",
            color: "white"
        }}>
            <div>
                <hr className={styles.gestionFooter} />
                < Nosotros />
            </div>
            <p>&copy; 2026 - Richard Lopez / Desarrollador de Software / Todos los derechos reservados</p>
        </footer>
    );
}
export default Footer;