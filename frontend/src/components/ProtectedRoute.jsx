import { Navigate, useLocation } from "react-router-dom";

const ProtectedRoute = ({ children }) => {

    const isLoggedIn = sessionStorage.getItem("isLoggedIn") === "true";
    const location = useLocation();

    if (!isLoggedIn) {
        const type = location.pathname.includes("found")
            ? "found"
            : "lost";

        return (
            <Navigate
                to={`/sign-in-required/${type}`}
                replace
            />
        );
    }

    return children;
};

export default ProtectedRoute;