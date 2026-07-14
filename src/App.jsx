import './App.css'
import { Layout } from './Layout/Layout';
import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Favoritos from './pages/Favoritos';
import ProductoDetalle from './componentes/ItemDetalle/ItemDetalle';
import Carrito from './componentes/Carrito/carrito';
import { ItemListContainer } from './componentes/ItemListContainer/ItemListContainer';
import ProductosDB from './componentes/ProductosDB/ProductosDB';
import Gestion from './componentes/GestionProductos/GestionProductos';
import GestionCupones from './componentes/GestionCupones/GestionCupones';
import Login from './componentes/Login/Login';
import Registro from './componentes/Registro/Registro';
import ProtectedRoute from './componentes/ProtectedRoute/ProtectedRoute';

function App() {
  return (
    <Routes>
      {/* Rutas que comparten el diseño del Layout */}
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/home" element={<Home />} />
        <Route path="/productos" element={<ItemListContainer Mensaje="Nuestros productos" />} />

        {/* Ruta Protegida: Administración */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute rolesPermitidos={['admin']}>
              <Gestion />
            </ProtectedRoute>
          }
        />

        {/* ¡NUEVA RUTA PROTEGIDA!: Gestión de Cupones */}
        <Route
          path="/gestionCupones"
          element={
            <ProtectedRoute rolesPermitidos={['admin']}>
              <GestionCupones />
            </ProtectedRoute>
          }
        />
        {/* Rutas fuera del Layout */}
        <Route path="/favoritos" element={<Favoritos />} />
        <Route path="/productos/:id" element={<ProductoDetalle />} />
        <Route path="/carrito" element={<Carrito />} />
        <Route path="/productosDB" element={<ProductosDB Mensaje="Nuestros productos" />} />
        <Route path="/login" element={<Login />} />
        <Route path="/registro" element={<Registro />} />
      </Route>


    </Routes >
  );
}

export default App;