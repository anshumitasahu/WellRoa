// const API_BASE = "http://localhost:3000";
// const API_BASE = "http://192.168.29.7:3000"

const API_BASE = import.meta.env.VITE_API_BASE

export const API_ROUTES = {
    USELOGINROUTES: {
        POST: `${API_BASE}/auth/user/login`
    },
    GETUSER: {
        GET: `${API_BASE}/user/me`
    }
} 