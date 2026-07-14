import style from './Navbar.module.css';
import { Link } from 'react-router-dom';
// 1. Importamos nuestro custom Hook
import { useCart } from '../../context/ContextCarrito.jsx';
import { useAuth } from '../../context/AuthContext.jsx';

function Navbar() {
    // 2. Usamos el hook para acceder a la función
    const { getCartQuantity } = useCart();
    const totalItems = getCartQuantity();
    const { user, logout } = useAuth(); // Obtenemos el usuario y la función de logout

    return (
        <nav>
            <div className={style.navContainer}>
                <p><Link to="/home">La Gran Esquina del PVC</Link></p>
                <div>
                    <ul className={style.navList}>
                        <li><Link to="/home">Inicio</Link></li>
                        <li><Link to="/productos">Productos</Link></li>

                        {/* 1. MOSTRAR SOLO SI EL USUARIO EXISTE Y ES ADMIN */}
                        {user && user.rol === 'admin' && (
                            <>
                                <li><Link to="/admin">Administración</Link></li>
                                <li><Link to="/gestionCupones">Cupones</Link></li>
                            </>
                        )}

                        <li>
                            <Link to="/carrito">
                                Carrito 🛒 {totalItems > 0 && <span>{totalItems}</span>}
                            </Link>
                        </li>

                        {/* 2. RENDERIZADO CONDICIONAL DE AUTENTICACIÓN (Sin etiqueta <form> innecesaria) */}
                        {user ? (
                            <>
                                <li><span className={style.userGreeting}>¡Hola, {user.email}!</span></li>
                                <li>
                                    {/* Es importante definir type="button" para que no intente recargar la página */}
                                    <button type="button" onClick={logout} className={style.logoutBtn}>
                                        Cerrar Sesión
                                    </button>
                                </li>
                            </>
                        ) : (
                            <li><Link to="/login">Login</Link></li>
                        )}
                    </ul>
                </div>
            </div>
        </nav>
    );
}

export default Navbar;