import { useMutation } from "@tanstack/react-query";
import { login } from "../services/auth.service";
import { useAuthStore } from "../store/auth.store";

export function useLogin() {
    const setLoading = useAuthStore((state) => state.setLoading)
    const setAccessToken = useAuthStore(
        (state)=> state.setAccessToken
    )
    const mutation = useMutation({
        mutationFn: login,
        onSuccess:  (data) =>{
            setAccessToken(data.accessToken)
            
        },
        onError: (error) => {
            console.log(error.response?.data?.message);
        }
    })
    return {
        handleLogin: mutation.mutateAsync,
        loading: mutation.isPending,
        error: mutation.error
    };
}