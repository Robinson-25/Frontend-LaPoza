import { refreshToken } from "./tokenService";

export async function apiFetch(url, options = {}) {

    let token;

    try {
        token = await refreshToken();
    } catch {
        localStorage.removeItem("token");
        localStorage.removeItem("refresh");
        localStorage.removeItem("user");

        window.location.href = "/";
        return;
    }

    let response = await fetch(

        url,

        {
            ...options,

            headers: {

                ...options.headers,

                Authorization: `Bearer ${token}`

            }

        }

    );

    return response;

}