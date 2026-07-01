import { Navigate } from "react-router-dom";

export default function RoleRoute({
    user,
    allowedRoles,
    children
}) {

    if (!user) {

        return <Navigate to="/" />;

    }

    if (!allowedRoles.includes(user.rol)) {

        return <Navigate to="/" />;

    }

    return children;

}