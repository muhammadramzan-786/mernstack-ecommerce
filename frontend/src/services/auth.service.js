import api from "../api/axios"

export const login = async (credentials) => {
    const {data} = await api.post("/auth/login", credentials)
    return data
}

export const refreshToken = async () => {
    const {data} = await api.post("/auth/access-token")
    return data
}