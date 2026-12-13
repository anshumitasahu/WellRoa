import { useQuery } from "@tanstack/react-query"
import axios from "axios"
import type { HealthProfileByIdQueryResponse } from "../../types/types"
import { API_ROUTES } from "../../lib/api"
import { useParams } from "react-router-dom"

export const useGetHealthProfileById = (id: string) => {
    return useQuery({
        enabled: !!id,
        queryKey: ["get-healthProfile", id],
        queryFn: async () => {
            const res = await axios.get<HealthProfileByIdQueryResponse>(API_ROUTES.HEALTHPROFILE.GETBYID(id), {
                withCredentials: true
            })

            return res.data;
        }
    })
}

export default function HealthProfile() {
    const { id } = useParams();
    const { data: healthProfileByidResponse, isLoading, isError } = useGetHealthProfileById(id!);

    const healthProfile = healthProfileByidResponse?.data;

    if (isLoading) {
        return <p>Loadong...</p>
    }

    if (isError) {
        return <p>Error fetching Member</p>
    }

    if (!healthProfile) { return <p>Member not found</p> }

    return (
        <div>
            {healthProfile.name}

            <div>
                {healthProfile.ongoingHealthIssue}
            </div>
            <div>
                {healthProfile.dateOfBirth}
            </div>
        </div>
    )
}