import { jwtDecode } from "jwt-decode";

export const getToken = () => {
    return localStorage.getItem("token");
};

export const isAuthenticated = () => {
    return !!getToken();
};

export const getUserRole = () => {
    const token = getToken();
    if (!token) return null;

    try {
        const decoded = jwtDecode(token);

        // ✅ HANDLE BOTH CASES SAFELY
        if (decoded.role) {
            return decoded.role;
        }

        if (decoded.roles && Array.isArray(decoded.roles)) {
            return decoded.roles[0]; // ROLE_USER / ROLE_ADMIN
        }

        if (decoded.authorities && Array.isArray(decoded.authorities)) {
            return decoded.authorities[0];
        }

        return null;
    } catch (error) {
        console.error("Invalid token", error);
        return null;
    }
};