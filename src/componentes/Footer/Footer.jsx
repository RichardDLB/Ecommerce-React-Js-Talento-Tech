import Nosotros from "../Nosotros/Nosotros";
function Footer() {
    return (
        <footer style={{
            padding: "10px",
            textAlign: "center", 
            marginTop: "20px", 
            color: "white"
        }}>
            <div>
                < Nosotros />
            </div>
            <p>&copy; 2026 - Richard Lopez / Desarrollador de Software / Todos los derechos reservados</p>
        </footer>
    );
}
export default Footer;