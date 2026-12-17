import { useQuery } from "@tanstack/react-query"
import axios from "axios"
import { API_ROUTES } from "../../lib/api"
import { Loader } from "lucide-react"
import { Navigate, useLocation } from "react-router-dom"
import type { ReactNode } from "react"


export default function Auth({
    children
}: {
    children: ReactNode
}) {
    const { isLoading, isSuccess, data } = useQuery({
        queryKey: ["me"],
        queryFn: async () => {
            const res = await axios.get(API_ROUTES.MEDICINE.GET, {
                withCredentials: true
            })
            return res.data;
        },

        retry: false,
    })

    if (isLoading) {
        return <div
            className="w-screen h-100 flex  justify-center items-center"
        >
            <Loader />
        </div>
    }

    const isAuthenticated = isSuccess && data?.success;
    const location = useLocation();

    if (!isAuthenticated) {
        if (location.pathname !== "/auth") {
            return <Navigate to="/auth" replace />;
        }
        return <>{children}</>;
    }


    if (isSuccess) {
        const ALLOWED_PATHS = ["/me", "/home", "/healthProfile", "/healthProfile/:id", "/createHealthProfile", "/createMed", "/medicine-inventory"];

        const isAllowed = ALLOWED_PATHS.includes(location.pathname) || /^\/healthProfile\/[^/]+$/.test(location.pathname);

        if (!isAllowed) {
            return <Navigate to="/me" replace />
        }
    }

    return <>{children}</>
}