// ========================================
// 1. DATOS DE PRODUCTOS CON IMÁGENES
// ========================================
const productos = [
    { 
        id: 1, 
        nombre: "Laptop Gaming", 
        precio: 12000,
        imagen: "img/laptop.jpg",
        descripcion: "Laptop de alto rendimiento para gaming y trabajo"
    },
    { 
        id: 2, 
        nombre: "Mouse Inalámbrico", 
        precio: 350,
        imagen: "img/mouse.jpg",
        descripcion: "Mouse ergonómico con conectividad Bluetooth"
    },
    { 
        id: 3, 
        nombre: "Teclado Mecánico", 
        precio: 850,
        imagen: "img/teclado.jpg",
        descripcion: "Teclado mecánico RGB con switches táctiles"
    },
    { 
        id: 4, 
        nombre: "Audífonos Premium", 
        precio: 550,
        imagen: "img/audifonos.jpg",
        descripcion: "Audífonos con cancelación de ruido"
    },
    { 
        id: 5, 
        nombre: "Monitor 24''", 
        precio: 3200,
        imagen: "img/monitor.jpg",
        descripcion: "Monitor Full HD 75Hz para máxima calidad"
    }
];

let carrito = [];

// ========================================
// 2. FUNCIÓN PARA MOSTRAR PRODUCTOS
// ========================================
function mostrarProductos() {
    const contenedor = document.getElementById("productos");
    contenedor.innerHTML = "";
    
    productos.forEach(producto => {
        const imagenURL = producto.imagen;
        // Placeholder mejorado con ícono
        const placeholderSVG = `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='100' viewBox='0 0 24 24' fill='none' stroke='%23667eea' stroke-width='1' stroke-linecap='round' stroke-linejoin='round'%3E%3Crect x='2' y='7' width='20' height='14' rx='2' ry='2'%3E%3C/rect%3E%3Cpath d='M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16'%3E%3C/path%3E%3C/svg%3E`;
        
        contenedor.innerHTML += `
            <div class="col-md-4 mb-4">
                <div class="card product-card shadow-sm h-100">
                    <div class="product-img-container">
                        <img src="${imagenURL}" 
                             class="product-img" 
                             alt="${producto.nombre}"
                             loading="lazy"
                             onerror="this.src='${placeholderSVG}'; this.onerror=null;">
                    </div>
                    <div class="card-body text-center">
                        <h5 class="product-title">${producto.nombre}</h5>
                        <p class="text-muted small">${producto.descripcion}</p>
                        <div class="product-price">$${producto.precio.toLocaleString()}</div>
                        <button class="btn btn-primary mt-3" onclick="agregarAlCarrito(${producto.id})">
                            <i class="bi bi-cart-plus"></i> Agregar al carrito
                        </button>
                    </div>
                </div>
            </div>
        `;
    });
}

// ========================================
// 3. FUNCIONES DEL CARRITO
// ========================================
function agregarAlCarrito(id) {
    const producto = productos.find(p => p.id === id);
    if (producto) {
        carrito.push(producto);
        actualizarCarrito();
        mostrarNotificacion(`${producto.nombre} agregado al carrito`);
    } else {
        alert("Producto no encontrado");
    }
}

function eliminarDelCarrito(index) {
    if (index >= 0 && index < carrito.length) {
        const productoEliminado = carrito[index];
        carrito.splice(index, 1);
        actualizarCarrito();
        mostrarNotificacion(`${productoEliminado.nombre} eliminado del carrito`, 'danger');
    }
}

function vaciarCarrito() {
    if (carrito.length > 0 && confirm('¿Estás seguro de vaciar el carrito?')) {
        carrito = [];
        actualizarCarrito();
        mostrarNotificacion('Carrito vaciado', 'warning');
    }
}

function actualizarCarrito() {
    const lista = document.getElementById("carrito");
    lista.innerHTML = "";
    let total = 0;
    
    if (carrito.length === 0) {
        lista.innerHTML = `
            <li class="list-group-item text-center text-muted">
                <i class="bi bi-cart-x"></i> El carrito está vacío
            </li>
        `;
    } else {
        carrito.forEach((item, i) => {
            total += item.precio;
            const imagenURL = item.imagen || 'https://via.placeholder.com/60x60?text=Producto';
            const placeholderSVG = `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='50' height='50' viewBox='0 0 24 24' fill='none' stroke='%23667eea' stroke-width='1'%3E%3Crect x='2' y='7' width='20' height='14' rx='2' ry='2'%3E%3C/rect%3E%3Cpath d='M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16'%3E%3C/path%3E%3C/svg%3E`;
            
            lista.innerHTML += `
                <li class="list-group-item cart-item d-flex justify-content-between align-items-center">
                    <div class="d-flex align-items-center flex-grow-1">
                        <div class="cart-item-img-container">
                            <img src="${imagenURL}" 
                                 class="cart-item-img" 
                                 alt="${item.nombre}"
                                 loading="lazy"
                                 onerror="this.src='${placeholderSVG}'; this.onerror=null;">
                        </div>
                        <div class="flex-grow-1">
                            <strong>${item.nombre}</strong><br>
                            <small class="text-muted">$${item.precio.toLocaleString()}</small>
                        </div>
                    </div>
                    <button class="btn btn-danger btn-sm ms-2" onclick="eliminarDelCarrito(${i})">
                        <i class="bi bi-trash"></i>
                    </button>
                </li>
            `;
        });
    }
    
    document.getElementById("total").innerText = total.toLocaleString();
}

// ========================================
// 4. NOTIFICACIONES TEMPORALES
// ========================================
function mostrarNotificacion(mensaje, tipo = 'success') {
    // Crear elemento de notificación
    const notificacion = document.createElement('div');
    notificacion.className = `alert alert-${tipo} alert-dismissible fade show position-fixed top-0 end-0 m-3`;
    notificacion.style.zIndex = '9999';
    notificacion.style.minWidth = '250px';
    notificacion.style.animation = 'slideInRight 0.3s ease-out';
    notificacion.innerHTML = `
        <i class="bi bi-${tipo === 'success' ? 'check-circle' : 'exclamation-triangle'}"></i>
        ${mensaje}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;
    
    document.body.appendChild(notificacion);
    
    // Auto-cerrar después de 3 segundos
    setTimeout(() => {
        if (notificacion) notificacion.remove();
    }, 3000);
}

// ========================================
// 5. FUNCIÓN DE FINALIZAR COMPRA
// ========================================
function finalizarCompra() {
    if (carrito.length === 0) {
        mostrarNotificacion("El carrito está vacío", "warning");
    } else {
        const total = document.getElementById("total").innerText;
        mostrarNotificacion(`¡Gracias por tu compra! Total: $${total}`, "success");
        carrito = [];
        actualizarCarrito();
    }
}

// ========================================
// 6. INICIALIZAR LA APLICACIÓN
// ========================================
document.addEventListener('DOMContentLoaded', () => {
    mostrarProductos();
    actualizarCarrito();
});