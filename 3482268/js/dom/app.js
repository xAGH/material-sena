// Selector genérico individual
const titulo = document.querySelector("#titulo"); // Por id
const descripcion = document.querySelector(".descripcion"); // Por clase
const primerItem = document.querySelector("li");          // Por etiqueta
const itemLista = document.querySelector("#lista-productos li"); // Selector combinado

// Selector genérico múltiple
const itemsLista = document.querySelectorAll("#lista-productos li"); // Selector combinado -> Si no encuentra ninguno = []

// Selectores específicos
// document.getElementById("titulo"); // Por id -> Si no, retorna null;
// document.getElementsByName()
// document.getElementsByTagName()
// document.getElementsByClassName()

console.log(titulo.textContent)

titulo.textContent = "Bienvenido a mi tienda";

const div = document.querySelector("#contenedor")

console.log(div.innerHTML)
div.innerHTML = "<p>Bienvenido a la <strong>tienda</strong></p>"

const banner = document.querySelector("#banner");
console.log(banner.src)
console.log(banner.name)
console.log(banner.id)
console.log(banner.alt)
console.log(banner.classList)

banner.alt = "Promociones de temporada";

banner.setAttribute("title", "Promociones")
banner.getAttribute("title")
banner.removeAttribute("title")


const btnComprar = document.querySelector("#btn-comprar")
console.log(btnComprar.dataset.id)
console.log(btnComprar.dataset.precio)
console.log(btnComprar.dataset.nombre)

btnComprar.dataset.rol = "comprar";
console.log(btnComprar.dataset.rol)

titulo.style.color = "#FF0000"
titulo.style.backgroundColor = "lightblue"

const pDescripcion = document.querySelector(".descripcion");
pDescripcion.classList.add("destacado");
pDescripcion.classList.remove("destacado");
pDescripcion.classList.toggle("oculto");
pDescripcion.classList.toggle("oculto");


const listaProductos = document.querySelector("#lista-productos");

const li = document.createElement("li");
li.textContent = "Torre PC";
li.classList.add("producto");

listaProductos.append(li)

const productos = [
    { id: 1, nombre: "Teclado", precio: 85000 },
    { id: 2, nombre: "Monitor", precio: 650000 },
    { id: 3, nombre: "Mouse", precio: 45000 }
];

const contenedor = document.querySelector("#contenedor");

function mostrarProductos(lista) {
    contenedor.innerHTML = ""; // Limpia el contenido anterior

    lista.forEach(producto => {
        const tarjeta = document.createElement("article");
        tarjeta.classList.add("tarjeta");

        const nombre = document.createElement("h3");
        nombre.textContent = producto.nombre;

        const precio = document.createElement("p");
        precio.textContent = `$${producto.precio.toLocaleString("es-CO")}`;

        tarjeta.append(nombre, precio);
        contenedor.append(tarjeta);
    });
}

mostrarProductos(productos);

const lista = document.querySelector("#lista-productos");

console.log(lista.children);            // Elementos hijos
console.log(lista.firstElementChild);   // Primer hijo
console.log(lista.lastElementChild);    // Último hijo
console.log(lista.parentElement);       // Elemento padre

const item = document.querySelector(".producto");
console.log(item.closest("ul"));        // Ancestro más cercano que coincide con el selector

item.remove()