const API_URL = "https://jsonplaceholder.typicode.com/users";

const btnCargar = document.querySelector("#btn-cargar");
const estado = document.querySelector("#estado");
const contenedor = document.querySelector("#contenedor-usuarios");

async function cargarUsuarios() {
    // Estado: cargando
    estado.textContent = "Cargando usuarios...";
    btnCargar.disabled = true;
    contenedor.innerHTML = "";

    try {
        const respuesta = await fetch(API_URL);
        if (!respuesta.ok) throw new Error(`Error ${respuesta.status}`);

        const usuarios = await respuesta.json();

        // Estado: datos
        mostrarUsuarios(usuarios);
        estado.textContent = `Se cargaron ${usuarios.length} usuarios`;
    } catch (error) {
        // Estado: error
        estado.textContent = "No fue posible cargar los usuarios. Intente de nuevo.";
        console.error(error);
    } finally {
        btnCargar.disabled = false;
    }
}

function mostrarUsuarios(usuarios) {
    usuarios.forEach(({ name, email, address, company }) => {
        const tarjeta = document.createElement("article");
        tarjeta.classList.add("tarjeta");

        const nombre = document.createElement("h3");
        nombre.textContent = name;

        const correo = document.createElement("p");
        correo.textContent = email;

        const detalle = document.createElement("small");
        detalle.textContent = `${address.city} · ${company.name}`;

        tarjeta.append(nombre, correo, detalle);
        contenedor.append(tarjeta);
    });
}

btnCargar.addEventListener("click", cargarUsuarios);