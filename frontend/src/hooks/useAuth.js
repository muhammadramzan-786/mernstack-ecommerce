import { useMutation } from "@tanstack/react-query";
import { login } from "../services/auth.service";

export function useLogin() {
    const mutation = useMutation({
        mutationFn: login
    })
    return {
        handleLogin: mutation.mutateAsync,
        loading: mutation.isPending,
        error: mutation.error
    };
}