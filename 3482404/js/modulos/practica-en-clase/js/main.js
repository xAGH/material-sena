import { updateStatus, populateSelect, updateSelectValue, showPosts } from "./ui/update-view.js"
import { getUsers } from "./api/users.js"
import { getPostsByUserId } from "./api/posts.js"
import { getItem, setItem } from "./services/local-storage.js"
import { SELECTED_USER_KEY } from "./config.js"
import { filterPosts } from "./utils/posts-utils.js"

const usersSelect = document.querySelector("#users")
const postsContainer = document.querySelector("#posts-container")
const statusElement = document.querySelector("#status")
const filterPostsElement = document.querySelector("#filter-posts")

let posts = [];
let filteredPosts = [];

async function loadUsers() {
    updateStatus(statusElement, "Cargando usuarios...")

    try {
        const users = await getUsers();
        populateSelect(users)
        updateStatus(statusElement, "Usuarios cargados correctamente");

        const selectedUser = getItem(SELECTED_USER_KEY)

        if (selectedUser) {
            updateSelectValue(usersSelect, selectedUser);

        }

    } catch (e) {
        updateStatus(statusElement, "Problema al cargar los usuarios");
        console.error(e)
    }

}

async function loadPosts(userId) {
    setItem(SELECTED_USER_KEY, userId)
    updateStatus(statusElement, "Cargando publicaciones del usuario seleccionado...")

    try {
        const userPosts = await getPostsByUserId(userId)
        posts = userPosts;
        filteredPosts = userPosts;
        showPosts(postsContainer, filteredPosts)
        updateStatus(statusElement, "Publicaciones cargadas correctamente")

    } catch (e) {
        updateStatus(statusElement, "Problema al cargar las publicaciones");
        console.error(e)
    }

}


usersSelect.addEventListener("change", (e) => {
    loadPosts(e.target.value);
})

filterPostsElement.addEventListener("input", (e) => {
    filterPosts = filterPosts(posts, e.target.value)
})

loadUsers();