import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { CartProvider } from './context/ContextCarrito.jsx';
import './index.css'
import App from './App.jsx'
import { AuthProvider } from './context/AuthContext.jsx';

createRoot(document.getElementById('root')).render(

    <BrowserRouter basename={import.meta.env.BASE_URL}>
        <AuthProvider>
            <CartProvider> {/* Envolvemos la App */}
                <App />
            </CartProvider>
        </AuthProvider>
    </BrowserRouter>

)
