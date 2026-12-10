import { useQuery } from "@tanstack/react-query"
import axios from "axios"
import type { HealthProfileQueryResponse } from "../types/types"
import { API_ROUTES } from "../lib/api"

export const useGetHealthProfile = () => {
    return useQuery({
        queryKey: ["get-healthProfiles"],
        queryFn: async () => {
            const res = await axios.get<HealthProfileQueryResponse>(API_ROUTES.HEALTHPROFILE.GET, {
                withCredentials: true
            })

            return res.data;
        }
    })
}