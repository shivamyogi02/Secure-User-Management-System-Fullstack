import axiosInstance from "../api/axiosInstance";

export const register = async(data) => {
    await axiosInstance.post("/api/auth/register", {
        name: data.name,
        email: data.email,
        password: data.password,
    });
};

export const login = async(email, password) => {
    const response = await axiosInstance.post("/api/auth/login", {
        email: email,
        password: password,
    });

    // ✅ MUST HAPPEN
    localStorage.setItem("token", response.data.token);

    return response.data;
};

export const logout = () => {
    localStorage.removeItem("token");
    window.location.href = "/login";
};