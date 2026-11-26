const BASE_URL = "https://jsonplaceholder.typicode.com";

const usersSelect = document.querySelector("#users")
const postsContainer = document.querySelector("#posts-container")
const statusElement = document.querySelector("#status")
const filterPostsElement = document.querySelector("#filter-posts")

let posts = [];
let filteredPosts = [];

async function loadUsers() {
    statusElement.textContent = "Cargando usuarios..."
    try {
        const res = await fetch(`${BASE_URL}/users`)

        if (!res.ok) throw new Error("Error al cargar usuarios");

        const users = await res.json();

        populateSelect(users)
        statusElement.textContent = "Usuarios cargados correctamente"

        const selectedUser = localStorage.getItem("selectedUser");

        if (selectedUser) {
            usersSelect.value = selectedUser;
            loadPosts(Number(selectedUser))
        }

    } catch (error) {
        statusElement.textContent = "Problema al cargar los usuarios"
        console.error(error)
    }

}

async function populateSelect(users) {

    users.forEach(({ id, name }) => {
        const option = document.createElement("option");
        option.textContent = name;
        option.value = id;

        usersSelect.append(option);
    })
}

async function loadPosts(id) {
    localStorage.setItem("selectedUser", id)

    statusElement.textContent = "Cargando publicaciones del usuario seleccionado..."

    try {
        const res = await fetch(`${BASE_URL}/posts?userId=${id}`);

        if (!res.ok) throw new Error(`Eror al consultar las publicaciones del usuario con id ${id}`)

        const userPosts = await res.json();

        posts = userPosts;
        filteredPosts = userPosts;

        showPosts()
        statusElement.textContent = "Publicaciones cargadas correctamente"
    } catch (error) {
        statusElement.textContent = "Error cargando publicaciones del usuario"
        console.error(error)
    }
}

async function showPosts() {
    postsContainer.innerHTML = "";
    filteredPosts.forEach(({ title, body }) => {
        const card = document.createElement("article");

        const titleElement = document.createElement("h3")
        titleElement.textContent = title;

        const bodyElement = document.createElement("p")
        bodyElement.textContent = body;

        card.append(titleElement, bodyElement)

        postsContainer.append(card)

    })
}

async function filterPosts(searchText) {
    filteredPosts = posts.filter(({ title }) => {
        return title.includes(searchText);
    })
    showPosts();
}

document.addEventListener("DOMContentLoaded", loadUsers);

usersSelect.addEventListener("change", (e) => {
    loadPosts(e.target.value);
})
filterPostsElement.addEventListener("input", (e) => {
    filterPosts(e.target.value)
})