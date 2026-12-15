import { useQuery } from "@tanstack/react-query"
import axios from "axios"
import type { HealthProfileByIdQueryResponse } from "../../../types/types"
import { API_ROUTES } from "../../../lib/api"
import { useNavigate, useParams } from "react-router-dom"
import { ArrowLeft, Pen } from "lucide-react"
import { useState } from "react"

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
    const [isEditingHealthIssue, setIsEditingHealthIssue] = useState(false);
    const [isEditingMedHistory, setIsEditingMedHistory] = useState(false);
    const [isEditingSymptom, setIsEditingSymptom] = useState(false);
    const [isEditingOngoingMed, setIsEditingOngoingMeds] = useState(false);

    const healthProfile = healthProfileByidResponse?.data;

    const calculateAge = (dateOfBirth?: string | Date | null) => {
        if (!dateOfBirth) {
            return null
        }

        const dob = new Date(dateOfBirth);
        const today = new Date();

        let age = today.getFullYear() - dob.getFullYear();
        const monthDiff = today.getMonth() - dob.getMonth();

        if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < dob.getDate())) {
            age--;
        }

        return `${age} years`;
    }

    const navigate = useNavigate();

    if (isLoading) {
        return <p>Loadong...</p>
    }

    if (isError) {
        return <p>Error fetching Member</p>
    }

    if (!healthProfile) { return <p>Member not found</p> }

    return (
        <div className="p-4 flex flex-col h-screen overflow-scroll">
            <div>
                <ArrowLeft onClick={() => navigate(-1)} />
                <div className="border-b border-neutral-300 flex items-center p-4 pb-8 justify-between">
                    <div className="flex gap-5 items-center text-[#163501]">
                        <div className=" w-20">
                            <img src="/Avatar1.jpeg" alt="" className="border-3 border-white shadow-green-600 shadow-md rounded-full" />
                        </div>
                        <div>
                            <p className="text-2xl font-semibold">
                                {healthProfile.name}
                            </p>
                            <p>
                                {calculateAge(healthProfile.dateOfBirth)}
                            </p>
                        </div>
                    </div>
                    <div className="border rounded-2xl px-2 py-1 text-sm text-green-600 font-bold bg-[#F5F8F3]">
                        {healthProfile.type}
                    </div>
                </div>
            </div>
            <div className="px-5 flex flex-col gap-3 bg-[#F5F8F3]/80 py-10 mt-10 mx-20 rounded-2xl shadow-sm border border-[#E5EDE3]">
                <div>
                    <div className="flex justify-between items-center">
                        <p className="text-lg font-bold">Ongoing Health Issue</p>
                        {isEditingHealthIssue ? (
                            <div
                                className="bg-green-600 px-2 py-1 rounded-lg text-white font-semibold text-sm"
                                onClick={() => setIsEditingHealthIssue(false)}
                            >
                                Save
                            </div>
                        ) : (
                            <Pen
                                size={16}
                                onClick={() => setIsEditingHealthIssue(true)}
                            />
                        )}
                    </div>
                    {isEditingHealthIssue ? (
                        <textarea
                            name="" id=""
                            className="border border-neutral-100 p-4 rounded-xl my-3 bg-white shadow-xs w-full"
                        >
                            {healthProfile.ongoingHealthIssue}
                        </textarea>
                    ) : (
                        <div
                            className="border border-neutral-100 p-4 rounded-xl my-3 bg-white shadow-xs"
                        >
                            {healthProfile.ongoingHealthIssue ? healthProfile.ongoingHealthIssue : "No Ongoing Health Issue"}
                        </div>
                    )}
                </div>
                <div>
                    <div className="flex justify-between items-center">
                        <p className="text-lg font-bold">Medical History</p>
                        {isEditingOngoingMed ? (
                            <div
                                className="bg-green-600 px-2 py-1 rounded-lg text-white font-semibold text-sm"
                                onClick={() => setIsEditingOngoingMeds(false)}
                            >
                                Save
                            </div>
                        ) : (
                            <Pen
                                size={16}
                                onClick={() => setIsEditingOngoingMeds(true)}
                            />
                        )}
                    </div>
                    {isEditingOngoingMed ? (
                        <textarea
                            name="" id=""
                            className="border border-neutral-100 p-4 rounded-xl my-3 bg-white shadow-xs w-full"
                        >
                            {healthProfile.medicalHistory}
                        </textarea>
                    ) : (
                        <div
                            className="border border-neutral-100 p-4 rounded-xl my-3 bg-white shadow-xs"
                        >
                            {healthProfile.medicalHistory ? healthProfile.medicalHistory : "No Ongoing Health Issue"}
                        </div>
                    )}
                </div>
                <div>
                    <div className="flex justify-between items-center">
                        <p className="text-lg font-bold">Ongoing Medicine</p>
                        {isEditingMedHistory ? (
                            <div
                                className="bg-green-600 px-2 py-1 rounded-lg text-white font-semibold text-sm"
                                onClick={() => setIsEditingMedHistory(false)}
                            >
                                Save
                            </div>
                        ) : (
                            <Pen
                                size={16}
                                onClick={() => setIsEditingMedHistory(true)}
                            />
                        )}
                    </div>
                    {isEditingMedHistory ? (
                        <textarea
                            name="" id=""
                            className="border border-neutral-100 p-4 rounded-xl my-3 bg-white shadow-xs w-full"
                        >
                            {healthProfile?.ongoingMedicines?.length ? (
                                healthProfile.ongoingMedicines.map((med) => (
                                    <div key={med.id}>
                                        {med.medicine.name}
                                    </div>
                                ))
                            ) : (
                                "No Ongoing Medicines"
                            )}
                        </textarea>
                    ) : (
                        <div className="border border-neutral-100 p-4 rounded-xl my-3 bg-white shadow-xs">
                            {healthProfile?.ongoingMedicines?.length ? (
                                healthProfile.ongoingMedicines.map((med) => (
                                    <div key={med.id}>
                                        {med.medicine.name}
                                    </div>
                                ))
                            ) : (
                                "No Ongoing Medicines"
                            )}
                        </div>

                    )}
                </div>
            </div>
            <div className="px-5 flex flex-col gap-3 bg-[#F5F8F3]/80 py-10 mt-10 mx-20 rounded-2xl shadow-sm border border-[#E5EDE3]">
                <div className="flex justify-between items-center">
                    <p className="text-lg font-bold">Observed Symptoms</p>
                    {isEditingSymptom ? (
                        <div
                            className="bg-green-600 px-2 py-1 rounded-lg text-white font-semibold text-sm"
                            onClick={() => setIsEditingSymptom(false)}
                        >
                            Save
                        </div>
                    ) : (
                        <Pen
                            size={16}
                            onClick={() => setIsEditingSymptom(true)}
                        />
                    )}
                </div>
                {isEditingSymptom ? (
                    <textarea
                        name="" id=""
                        className="border border-neutral-100 p-4 rounded-xl my-3 bg-white shadow-xs w-full"
                    >
                        {healthProfile.medicalHistory}
                    </textarea>
                ) : (
                    <div
                        className="border border-neutral-100 p-4 rounded-xl my-3 bg-white shadow-xs"
                    >
                        {healthProfile.medicalHistory ? healthProfile.medicalHistory : "No Ongoing Health Issue"}
                    </div>
                )}
            </div>
            <div>
            </div>
        </div>
    )
}