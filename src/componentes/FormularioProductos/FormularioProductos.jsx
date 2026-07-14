// En src/componentens/FormularioProducto/FormularioProducto
// Por ahora, es un componente súper simple. Solo muestra el HTML.
export function FormularioProductos({ datosForm, manejarCambio, manejarEnvio, manejarCambioImagen, modoEdicion, loading }) {

    const formStyle = {
        display: 'flex',
        flexDirection: 'column',
        maxWidth: '24rem',
        margin: '3rem auto',
        padding: '1.5rem',
        border: '1px solid #ddd',
        borderRadius: '8px',
        gap: '16px'
    };

    const listStyle = {
        listStyleType: 'none', // Quita los puntos
        padding: 0,
        margin: '2rem 0',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', // Ordena en filas responsivas
        gap: '20px'
    };

    const cardStyle = {
        border: '1px solid #ddd',
        borderRadius: '8px',
        padding: '16px',
        backgroundColor: '#f9f9f9'
    };

    return (
        <form style={formStyle} onSubmit={manejarEnvio}>
            <h3>{modoEdicion ? 'Editar Producto' : 'Agregar Nuevo Producto'}</h3>
            <div>
                <label htmlFor="id">ID del Producto (Número):</label>
                <input
                    type="number"
                    id="id"
                    placeholder="Ej: 101"
                    name="id"
                    value={datosForm.id}
                    onChange={manejarCambio}
                    required
                />
            </div>
            {/* Nombre */}
            <div>
                <label htmlFor="nombre">Nombre del Producto:</label>
                <input
                    type="text"
                    id="nombre"
                    placeholder="Producto, artículo o herramienta"
                    name="nombre"
                    value={datosForm.nombre}
                    onChange={manejarCambio}
                    required
                />
            </div>
            {/* Categoría */}
            <div>
                <label htmlFor="categoria">Categoría:</label>
                <input
                    type="text"
                    id="categoria"
                    placeholder="Ej: herramientas, electro, indumentaria"
                    name="categoria"
                    value={datosForm.categoria}
                    onChange={manejarCambio}
                    required
                />
            </div>
            {/* Precio */}
            <div>
                <label htmlFor="precio">Precio:</label>
                <input
                    type="number"
                    id="precio"
                    placeholder="Ej: 10000"
                    name="precio"
                    value={datosForm.precio}
                    onChange={manejarCambio}
                    required
                />
            </div>
            {/* Stock */}
            <div>
                <label htmlFor="stock">Stock:</label>
                <input
                    type="number"
                    id="stock"
                    placeholder="Ej: 5"
                    name="stock"
                    value={datosForm.stock}
                    onChange={manejarCambio}
                    required
                />
            </div>
            {/* Destacado */}
            <div>
                <input
                    type="checkbox"
                    id="destacado"
                    name="destacado"
                    checked={datosForm.destacado}
                    onChange={manejarCambio}
                />
                <label htmlFor="destacado">¿Destacar producto en la tienda?</label>
            </div>
            {/* Detalle */}
            <div>
                <label htmlFor="detalle">Detalle / Descripción:</label>
                <textarea
                    id="detalle"
                    placeholder="Escribe una descripción detallada aquí..."
                    name="detalle"
                    value={datosForm.detalle}
                    onChange={manejarCambio}
                    rows="4"
                    required
                />
            </div>
            {/* Imagen */}
            <div>
                <label htmlFor="imagen">Imagen:</label>
                <input
                    type="file"
                    id="imagen"
                    name="imagen"
                    accept="image/*"
                    onChange={manejarCambioImagen}
                    required={!modoEdicion}
                />
            </div>
            <button type="submit" disabled={loading}>
                {loading ? 'Procesando...' : modoEdicion ? 'Actualizar Producto' : 'Agregar Producto'}
            </button>
        </form>
    );
}

