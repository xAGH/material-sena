export function getItem(key, defaultValue = null) {
    return localStorage.getItem(key) ?? defaultValue;
}

export function setItem(key, value) {
    localStorage.setItem(key, value);
}

export function clear() {
    localStorage.clear();
}