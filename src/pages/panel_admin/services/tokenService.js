export async function refreshToken() {

    const refresh = localStorage.getItem("refresh");

    if (!refresh) {

        return null;

    }

    const response = await fetch(

        "http://127.0.0.1:8000/api/token/refresh/",

        {
            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                refresh
            })
        }

    );

    if (!response.ok) {

        throw new Error();

    }

    const data = await response.json();

    localStorage.setItem(
        "token",
        data.access
    );

    return data.access;

}