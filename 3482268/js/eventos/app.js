const btn = document.querySelector("#btn-saludar");
const pMessage = document.querySelector("#mensaje");

btn.addEventListener("click", (event) => {
    pMessage.textContent = "Hola Alejo";
    console.log(event)
    console.log(event.type);   // "click"
    console.log(event.target); // El elemento sobre el que se hizo clic
});

const caja = document.querySelector("#caja");

caja.addEventListener("click", () => console.log("Clic"));
caja.addEventListener("dblclick", () => console.log("Doble clic"));
caja.addEventListener("mouseenter", () => caja.classList.add("resaltada"));
caja.addEventListener("mouseleave", () => caja.classList.remove("resaltada"));


document.addEventListener("keydown", (e) => {
    // e.preventDefault()
    console.log(`Tecla presionada:${e.key}`);

    if (e.key === "Escape") {
        console.log("Se presionó Escape");
    }

    console.log(e.ctrlKey)

    if (e.key === "s" && e.ctrlKey) {
        caja.classList.add("resaltada")
    }

    if (e.key === "k" && e.ctrlKey) {
        caja.classList.remove("resaltada")
    }
});

const inputNombre = document.querySelector("#campo-nombre")
const inputTyC = document.querySelector("#campo-tyc")
const selectCiudad = document.querySelector("#select-ciudad")
const vistaPrevia = document.querySelector("#vista-previa")

inputNombre.addEventListener("input", (e) => {
    vistaPrevia.textContent = e.target.value;
})

inputTyC.addEventListener("change", (e) => {
    console.log(e.target.checked)
})

selectCiudad.addEventListener("change", (e) => {
    vistaPrevia.textContent += e.target.value;
})

const listaTareas = document.querySelector("#lista-tareas");
const tareas = ["Estudiar DOM", "Hacer el taller", "Repasar eventos"];

tareas.forEach((tarea, indice) => {
    const li = document.createElement("li");
    li.textContent = tarea;

    const btnEliminar = document.createElement("button");
    btnEliminar.textContent = "Eliminar";
    btnEliminar.classList.add("btn-eliminar");
    btnEliminar.dataset.indice = indice;

    li.append(btnEliminar);

    // Forma manual e individual, no escala
    // li.addEventListener("click", () => li.remove())

    listaTareas.append(li);
});

listaTareas.addEventListener("click", (e) => {
    if (e.target.classList.contains("btn-eliminar")) {
        const li = e.target.closest("li")
        li.remove()
    }
})