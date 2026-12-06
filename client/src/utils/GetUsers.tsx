import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import type { UserQueryResponse } from "../types/types";
import { API_ROUTES } from "../lib/api";

export const useGetUsersQuery = () => {
    return useQuery({
        queryKey: ["get-users"],
        queryFn: async () => {
            const res = await axios.get<UserQueryResponse>(API_ROUTES.GETUSER.GET, {
                withCredentials: true
            })

            return res.data;
        }
    })
}