// Permite guardar un par llave-valor en el local storage
localStorage.setItem("name", "alejo")
localStorage.setItem("age", 1)

localStorage.setItem("skills", JSON.stringify(["python", "js"]))
localStorage.setItem("profile", JSON.stringify({ username: "Alejo", isAdmin: true }))

// Permite obtener un valor del local storage
localStorage.getItem("name") // alejo o, si no existe, undefined
Number(localStorage.getItem("age")) // "1"
JSON.parse(localStorage.getItem("skills")) // "1"
JSON.parse(localStorage.getItem("profile")) // "1"

// Permite eliminar una llave del local storage
// localStorage.removeItem("name")

// Permite limpiar todo el local storage
// localStorage.clear()