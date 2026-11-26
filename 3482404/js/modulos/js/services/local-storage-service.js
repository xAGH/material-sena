function save(key, value) {
    localStorage.setItem(key, value)
}

function get(key, defaultValue = null) {
    return localStorage.getItem(key) ?? defaultValue
}

export default function clear() {
    localStorage.clear()
}

export { save, get }