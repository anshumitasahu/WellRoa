import { useQuery } from "@tanstack/react-query"
import axios from "axios"
import type { MedicineQueryResponse } from "../types/types"
import { API_ROUTES } from "../lib/api"

export const useGetMedicinesQuery = () => {
    return useQuery({
        queryKey: ["get-Meds"],
        queryFn: async () => {
            const res = await axios.get<MedicineQueryResponse>(API_ROUTES.MEDICINE.GET, {
                withCredentials: true
            })
            return res.data;
        }
    })
}