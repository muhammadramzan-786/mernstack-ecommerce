import { create } from "zustand";

export const useAuthStore = create((set) => ({
    accessToken: null,
    loading: false,
    setAccessToken: (token)=> set({accessToken: token}),
    setLoading: (loading) => set({loading})
}))