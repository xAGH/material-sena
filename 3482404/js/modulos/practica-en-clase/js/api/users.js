import { BASE_URL } from "../config";

export async function getUsers() {
    const res = await fetch(`${BASE_URL}/users`)

    if (!res.ok) throw new Error("Error al cargar usuarios");

    return res.json();
}