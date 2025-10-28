// --- Cargar productos desde JSON ---
let productos = [];
const contenedor = document.getElementById("productos");
const listaCarrito = document.getElementById("lista-carrito");
const totalHTML = document.getElementById("total");
const vaciarBtn = document.getElementById("vaciar");

let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

// Productos
async function cargarProductos() {
  const response = await fetch("data.json");
  productos = await response.json();

  productos.forEach(prod => {
    const card = document.createElement("div");
    card.classList.add("card");
    card.innerHTML = `
      <h3>${prod.nombre}</h3>
      <p>Precio: $${prod.precio}</p>
      <button onclick="agregarAlCarrito(${prod.id})">Agregar</button>
    `;
    contenedor.appendChild(card);
  });
}

cargarProductos();

// --- Funciones---
function agregarAlCarrito(id) {
  const producto = productos.find(p => p.id === id);
  carrito.push(producto);
  guardarCarrito();
  mostrarCarrito();

  Swal.fire({
    icon: "success",
    title: "Producto agregado",
    text: `${producto.nombre} fue añadido al carrito`,
    showConfirmButton: false,
    timer: 1200
  });
}

function mostrarCarrito() {
  listaCarrito.innerHTML = "";
  carrito.forEach((item, index) => {
    const li = document.createElement("li");
    li.textContent = `${item.nombre} - $${item.precio}`;
    listaCarrito.appendChild(li);
  });

  const total = carrito.reduce((acc, item) => acc + item.precio, 0);
  totalHTML.textContent = `Total: $${total}`;
}

function guardarCarrito() {
  localStorage.setItem("carrito", JSON.stringify(carrito));
}

vaciarBtn.addEventListener("click", () => {
  carrito = [];
  guardarCarrito();
  mostrarCarrito();
  Swal.fire({
    icon: "info",
    title: "Carrito vacío",
    text: "Se eliminaron todos los productos"
  });
});

// Mostrar carrito 
mostrarCarrito();
