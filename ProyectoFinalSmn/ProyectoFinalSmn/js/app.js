// =====================
// CARRITO GLOBAL
// =====================
let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

// =====================
// AGREGAR AL CARRITO
// =====================
function agregarCarrito(nombre, precio, id, imagen){

    let input = document.getElementById(id);
    let cantidad = input ? parseInt(input.value) : 1;

    let existente = carrito.find(p => p.nombre === nombre);

    if(existente){
        existente.cantidad += cantidad;
    } else {
        carrito.push({
            nombre,
            precio,
            cantidad,
            imagen
        });
    }

    localStorage.setItem("carrito", JSON.stringify(carrito));

    mostrarMensaje("Producto agregado 🛒");
    actualizarContador();
}

// =====================
// CONTADOR DEL CARRITO
// =====================
function actualizarContador(){
    let total = 0;

    carrito.forEach(p => {
        total += p.cantidad;
    });

    let contador = document.getElementById("contador");
    if(contador){
        contador.innerText = total;
    }
}

// =====================
// RENDER CARRITO
// =====================
function renderCarrito(){

    let lista = document.getElementById("lista");
    if(!lista) return;

    lista.innerHTML = "";

    let total = 0;
    let totalProductos = 0;

    if (carrito.length === 0) {
        lista.innerHTML = "<p>Tu carrito está vacío</p>";
        actualizarResumen(0, 0);
        return;
    }

    carrito.forEach((p, index) => {

        total += p.precio * p.cantidad;
        totalProductos += p.cantidad;

        lista.innerHTML += `
        <div class="item">
            <img src="${p.imagen}" onerror="this.src='img/default.jpg'">
            <div class="item-info">
                <p><strong>${p.nombre}</strong></p>
                <p>$${p.precio}</p>

                <input type="number" min="1" value="${p.cantidad}" 
                class="cantidad" onchange="cambiarCantidad(${index}, this.value)">
            </div>

            <button class="btn-eliminar" onclick="eliminarProducto(${index})">🗑️</button>
        </div>
        `;
    });

    actualizarResumen(total, totalProductos);
}

// =====================
// CAMBIAR CANTIDAD
// =====================
function cambiarCantidad(index, nuevaCantidad){
    carrito[index].cantidad = parseInt(nuevaCantidad);
    localStorage.setItem("carrito", JSON.stringify(carrito));
    renderCarrito();
    actualizarContador();
}

// =====================
// ELIMINAR PRODUCTO
// =====================
function eliminarProducto(index){

    let items = document.querySelectorAll(".item");
    let item = items[index];

    // animación
    item.style.transition = "all 0.4s ease";
    item.style.opacity = "0";
    item.style.transform = "translateX(50px)";

    // eliminar después de animar
    setTimeout(() => {
        carrito.splice(index, 1);
        localStorage.setItem("carrito", JSON.stringify(carrito));
        renderCarrito();
        actualizarContador();
    }, 400);
}

// =====================
// VACIAR CARRITO
// =====================
function vaciarCarrito(){
    carrito = [];
    localStorage.setItem("carrito", JSON.stringify(carrito));
    renderCarrito();
    actualizarContador();
}

// =====================
// RESUMEN
// =====================
function actualizarResumen(total, cantidad){
    let totalPrecio = document.getElementById("totalPrecio");
    let totalProductos = document.getElementById("totalProductos");

    if(totalPrecio) totalPrecio.innerText = "$" + total;
    if(totalProductos) totalProductos.innerText = cantidad;
}

// =====================
// COMPRAR TODO (WHATSAPP)
// =====================
function comprarTodo(){
    let msg = "Hola quiero comprar:%0A";

    carrito.forEach(p => {
        msg += `${p.nombre} x${p.cantidad} - $${p.precio}%0A`;
    });

    window.open("https://wa.me/573507383721?text=" + msg);
}

// =====================
// COMPRA DIRECTA
// =====================
function comprarDirecto(producto){
    window.open("https://wa.me/573507383721?text=Quiero comprar " + producto);
}

// =====================
// BUSCADOR PRO
// =====================
function buscarProducto(){

    let input = document.getElementById("buscador");
    if(!input) return;

    let texto = input.value.toLowerCase();
    let productos = document.querySelectorAll(".producto");
    let sugerencias = document.getElementById("sugerencias");
    let sinResultados = document.getElementById("sinResultados");

    if(sugerencias){
        sugerencias.innerHTML = "";
        sugerencias.style.display = "none";
    }

    let resultados = 0;

    productos.forEach(p => {

        let nombre = p.querySelector("h3").innerText.toLowerCase();

        if(nombre.includes(texto)){
            p.style.display = "block";
            resultados++;

            if(texto !== "" && sugerencias){
                sugerencias.innerHTML += `
                <div class="sugerencia" onclick="seleccionar('${nombre}')">
                    ${nombre}
                </div>`;
            }

        } else {
            p.style.display = "none";
        }
    });

    if(sugerencias && texto !== "" && sugerencias.innerHTML !== ""){
        sugerencias.style.display = "block";
    }

    if(sinResultados){
        sinResultados.style.display = resultados === 0 ? "block" : "none";
    }
}

// =====================
// LIMPIAR BUSQUEDA
// =====================
function limpiarBusqueda(){
    let input = document.getElementById("buscador");
    if(input) input.value = "";

    buscarProducto();

    let sugerencias = document.getElementById("sugerencias");
    if(sugerencias) sugerencias.style.display = "none";
}

// =====================
// SELECCIONAR SUGERENCIA
// =====================
function seleccionar(texto){
    let input = document.getElementById("buscador");
    if(input) input.value = texto;

    buscarProducto();

    let sugerencias = document.getElementById("sugerencias");
    if(sugerencias) sugerencias.style.display = "none";
}
function mostrarMensaje(texto){
    let msg = document.createElement("div");
    msg.innerText = texto;

    msg.style.position = "fixed";
    msg.style.bottom = "20px";
    msg.style.right = "20px";
    msg.style.background = "#000";
    msg.style.color = "#fff";
    msg.style.padding = "10px 20px";
    msg.style.borderRadius = "10px";

    document.body.appendChild(msg);

    setTimeout(() => {
        msg.remove();
    }, 2000);
}

// =====================
// INICIALIZACIÓN GLOBAL
// =====================
document.addEventListener("DOMContentLoaded", () => {
    actualizarContador();
    renderCarrito();
});