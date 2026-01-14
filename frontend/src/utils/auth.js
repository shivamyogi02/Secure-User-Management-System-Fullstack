import { jwtDecode } from "jwt-decode";

/* Save token */
export const setToken = (token) => {
    localStorage.setItem("token", token);
};

/* Get token */
export const getToken = () => {
    return localStorage.getItem("token");
};

/* Remove token (logout) */
export const removeToken = () => {
    localStorage.removeItem("token");
};

/* Decode JWT */
export const getDecodedToken = () => {
    const token = getToken();
    if (!token) return null;

    try {
        return jwtDecode(token);
    } catch (error) {
        return null;
    }
};

/* Get role from token */
export const getUserRole = () => {
    const decoded = getDecodedToken();
    return decoded ? .role || null;
};

/* Check login */
export const isLoggedIn = () => {
    return !!getToken();
};