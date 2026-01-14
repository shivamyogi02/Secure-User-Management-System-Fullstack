import axios from "axios";

const API = "http://localhost:8080/api/admin";

const authHeader = () => ({
    headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`
    }
});

export const fetchAdminStats = () =>
    axios.get(`${API}/stats`, authHeader());

export const fetchUsers = () =>
    axios.get(`${API}/users`, authHeader());