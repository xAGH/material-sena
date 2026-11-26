export function updateStatus(element, message) {
    element.textContent = message
}

export function populateSelect(select, users) {

    users.forEach(({ id, name }) => {
        const option = document.createElement("option");
        option.textContent = name;
        option.value = id;

        select.append(option);
    })
}

export function updateSelectValue(select, value) {
    selected.value = value;
}

export async function showPosts(container, posts) {
    container.innerHTML = "";
    posts.forEach(({ title, body }) => {
        const card = document.createElement("article");

        const titleElement = document.createElement("h3")
        titleElement.textContent = title;

        const bodyElement = document.createElement("p")
        bodyElement.textContent = body;

        card.append(titleElement, bodyElement)

        container.append(card)

    })
}