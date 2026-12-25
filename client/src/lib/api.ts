// const API_BASE = "http://localhost:3000";
// const API_BASE = "http://192.168.29.7:3000"

const API_BASE = import.meta.env.VITE_API_BASE

export const API_ROUTES = {
    USERLOGINROUTES: {
        POST: `${API_BASE}/auth/user/login`
    },
    USER: {
        GET: `${API_BASE}/user/me`,
        UPDATE: `${API_BASE}/user/update/me`,
        LOGOUT: `${API_BASE}/auth/user/logout`,
        REGISTER: `${API_BASE}/auth/register`
    },
    HEALTHPROFILE: {
        GET: `${API_BASE}/api/healthProfile/get`,
        POST: `${API_BASE}/api/healthProfile/create`,
        GETBYID: (id: string) => `${API_BASE}/api/healthProfile/get/${id}`,
        UPDATE: (id: string) => `${API_BASE}/api/healthProfile/update/${id}`,
        DELETE: (id: string) => `${API_BASE}/api/healthProfile/delete/${id}`
    },
    MEDICINE: {
        GET: `${API_BASE}/api/medicine/get`,
        POST: `${API_BASE}/api/medicine/create`,
        UPDATE: `${API_BASE}/api/medicine/update`
    },
    ONGOINGMEDICINE: {
        POST: (id: string) => `${API_BASE}/api/ongoingMeds/create/${id}`,
        GET: (id: string) => `${API_BASE}/api/ongoingMeds/getById/${id}`
    },
    VACCINES: {
        POST: (id: string) => `${API_BASE}/api/vaccine/post/${id}`,
        GET: `${API_BASE}/api/vaccine/get`,
        GETBYID: (id: string) => `${API_BASE}/api/vaccine/get/${id}`,
    },
    VACCINEDOSE: {
        POST: (id: string) => `${API_BASE}/api/vaccine/postDose/${id}`,
        GET: (id: string) => `${API_BASE}/api/vaccine/get/dose/${id}`,
    }
} 