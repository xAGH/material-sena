import { BASE_URL } from "../config";

export async function getPostsByUserId(userId) {
    const res = await fetch(`${BASE_URL}/posts?userId=${userId}`);

    if (!res.ok) throw new Error(`Eror al consultar las publicaciones del usuario con id ${id}`)

    return res.json();
} 