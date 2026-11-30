import { useEffect } from "react";
import { useAuthStore } from "../store/auth.store";
import { refreshToken } from "../services/auth.service";

function AuthInitializer({ children }) {

    const setAccessToken = useAuthStore(
        (state) => state.setAccessToken
    );

    const setInitialized = useAuthStore(
        (state) => state.setInitialized
    );

    useEffect(() => {

        const initializeAuth = async () => {
            try {
                const data = await refreshToken();

                setAccessToken(data.accessToken);

            } catch (error) {

                setAccessToken(null);

            } finally {

                setInitialized(true);

            }
        };

        initializeAuth();

    }, [setAccessToken, setInitialized]);

    return children;
}

export default AuthInitializer;