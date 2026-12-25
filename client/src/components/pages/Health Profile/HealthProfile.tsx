import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import axios from "axios"
import type { HealthProfileByIdQueryResponse, HealthProfileType, VaccineQueryForIdResponse } from "../../../types/types"
import { API_ROUTES } from "../../../lib/api"
import { useNavigate, useParams } from "react-router-dom"
import { ArrowLeft, EllipsisVertical, Pen, Plus } from "lucide-react"
import { useEffect, useState } from "react"
import CreateOngoingMeds from "../CreateOngoingMeds"
import InfoOngoingMeds from "../InfoOngoingMeds"
import { useGetVaccine } from "../VaccinesTable"

export interface HealthProfileQuery {
    name: string;
    dateOfBirth: string;
    type: HealthProfileType;
    ongoingHealthIssue: string | null;
    medicalHistory: string | null;
}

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

    const queryClient = useQueryClient();

    const [ongoingHealthIssue, setOngoingHealthIssue] = useState(healthProfile?.ongoingHealthIssue ?? null);
    const [medicalHistory, setMedicalHistory] = useState(healthProfile?.medicalHistory ?? "");
    const [name, setName] = useState(healthProfile?.name ?? "")
    const [dateOfBirth, setDateOfBirth] = useState(healthProfile?.dateOfBirth ?? String(healthProfile?.dateOfBirth));
    const [type, setType] = useState<HealthProfileType>(healthProfile?.type ?? "PET");

    const [isEditing, setIsEditing] = useState(false);
    const [isOpenForm, setIsOpenForm] = useState(false);
    const [activeMenu, setActiveMenu] = useState<string | null>(null);
    const [isOpen, setIsOpen] = useState(false)
    const [activeInfo, setActiveInfo] = useState<string | null>(null)

    useEffect(() => {
        if (healthProfile) {
            setName(healthProfile.name)
            setDateOfBirth(healthProfile.dateOfBirth)
            setType(healthProfile.type)
            setOngoingHealthIssue(healthProfile.ongoingHealthIssue)
        }
    }, [healthProfile]);

    const navigate = useNavigate();

    const updateDetails = useMutation({
        mutationFn: async (data: HealthProfileQuery) => {
            if (!id) return;
            const res = await axios.patch<Response>(API_ROUTES.HEALTHPROFILE.UPDATE(id), data, {
                withCredentials: true
            });
            return res.data;
        },
        onSuccess: () => {
            alert("Details Updated Successfully");

            queryClient.invalidateQueries({
                queryKey: ["get-healthProfile", id]
            });

            setIsEditing(false);
        }
    })

    const handleUpdateDetails = () => {
        updateDetails.mutate({
            name,
            dateOfBirth,
            type,
            ongoingHealthIssue,
            medicalHistory
        })
    }

    const healthProfileTypes: HealthProfileType[] = ["HUMAN", "PET"];

    const useGetVaccineById = (id?: string) => {
        return useQuery({
            queryKey: ["get-vaccines-by-id", id],
            queryFn: async () => {
                if (!id) throw new Error("HealthProfile ID missing");
                const res = await axios.get<VaccineQueryForIdResponse>(API_ROUTES.VACCINES.GETBYID(id), {
                    withCredentials: true
                });
                return res.data
            },
            enabled: !!id,
        })
    }

    const vaccinesResponse = useGetVaccineById(id)
    const vaccine = vaccinesResponse.data?.data ?? []


    if (isLoading) {
        return <p>Loadong...</p>
    }

    if (isError) {
        return <p>Error fetching Member</p>
    }

    if (!healthProfile) { return <p>Member not found</p> }

    if (!id) return;

    return (
        <div className="p-4 flex flex-col h-screen overflow-scroll max-w-7xl mx-auto">
            <div> {/*head*/}
                <button
                    className="bg-[#F5F8F3] p-2 rounded-full md:hidden"
                    onClick={() => navigate(-1)}>
                    <ArrowLeft size={18} />
                </button>
                <div className="flex items-center p-4 py-8 justify-center">
                    <div className="gap-5 items-center text-[#163501]">
                        <div className="w-30 h-30">
                            <img src="https://assets.carat-api.im/publication/upload_from_app/public/20260602/c976fd41-394b-444b-bbd6-22733f32293d.jpg?w=600&f=webp" alt="" className="border-neutral-300 border-1 rounded-full object-cover w-full h-full" />
                        </div>
                        {isEditing ? (
                            <div>
                                <div className="flex gap-3 items-center">
                                    <input
                                        className="text-2xl font-semibold w-38 "
                                        value={name}
                                        onChange={(e) => setName(e.target.value)}
                                    />
                                    <div>
                                    </div>
                                    <div className="flex items-center gap-5">
                                        <button
                                            onClick={() => {
                                                handleUpdateDetails()
                                                setIsEditing(false)
                                            }}
                                            className="bg-green-600 px-2 py-0.5 text-sm font-bold rounded-md text-white"
                                        >
                                            Save
                                        </button>
                                        <button
                                            onClick={() => {
                                                setIsEditing(false)
                                            }}
                                            className="bg-red-600 px-2 py-0.5 text-sm font-bold rounded-md text-white"
                                        >
                                            Cancel
                                        </button>
                                    </div>
                                </div>
                                <input
                                    type="date"
                                    value={dateOfBirth ? dateOfBirth.toString().split("T")[0] : ""}
                                    onChange={(e) => setDateOfBirth(e.target.value)}
                                />
                                <div>
                                    <select
                                        className="border rounded-2xl px-2 py-1 text-sm text-green-600 font-bold bg-[#F5F8F3]"
                                        name="type"
                                        id="type"
                                        value={type}
                                        onChange={(e) => setType(e.target.value as HealthProfileType)}
                                    >
                                        {healthProfileTypes.map((type) => (
                                            <option value={type}>{type}</option>
                                        ))}
                                    </select>
                                </div>
                            </div>
                        ) : (
                            <div>
                                <div className="flex gap-2 items-center justify-center">
                                    <p
                                        className="text-2xl font-semibold"
                                    >
                                        {healthProfile.name}
                                    </p>
                                    <div>
                                    </div>
                                    <button onClick={() => {
                                        setIsEditing(true)
                                    }
                                    }>
                                        <Pen size={12} />
                                    </button>
                                </div>
                                <div className="flex gap-5">
                                    <p className="text-xs">
                                        {calculateAge(healthProfile.dateOfBirth)}
                                    </p>
                                    <div
                                        className="text-xs text-green-600/70 font-bold"
                                    >
                                        {healthProfile.type}
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* vaccine */}
            <div className="bg-[#F5F8F3] rounded-2xl mt-10 p-5 mx-2 relative">
                <div className="grid md:grid-cols-2 gap-4 w-full">
                    <div className="w-full">
                        <h1 className="text-sm mb-4">
                            Vaccines to be taken
                        </h1>
                        {vaccine.map((v) => {
                            const completed = v.vaccineDoses.filter(dose => dose.takenAt !== null).length;
                            const total = v.vaccineDoses.length;
                            const nxtDate = v.vaccineDoses.filter((doses) => doses.takenAt !== null).sort((a, b) => Number(b.takenAt) - Number(a.takenAt)).map((dt, index) => (
                                <div key={index} >
                                    {new Date(dt.scheduledDate).toLocaleDateString('en-GB', {
                                        day: '2-digit',
                                        month: 'short',
                                        year: 'numeric',
                                    })}
                                </div>
                            ))
                            return (
                                <div
                                    key={v.id}
                                    className="border border-neutral-100 p-4 rounded-xl bg-white shadow-xs mb-3 grid grid-cols-3 justify-between"
                                >
                                    <div className="px-4 border-r border-neutral-200">
                                        <p className="text-sm">
                                            {v.name}
                                        </p>
                                        <p className="text-neutral-600 text-xs">
                                            {v.takingFor}
                                        </p>
                                    </div>
                                    <div className="px-4  border-r border-neutral-200">
                                        <p className="text-sm">
                                            {completed}/{total}
                                        </p>
                                        <p className="text-neutral-600 text-xs">Dose Completed</p>
                                    </div>
                                    <div className="px-4 text-sm">
                                        {nxtDate}
                                        <p className="text-neutral-600 text-xs">Next Schedule</p>
                                    </div>
                                </div>
                            )
                        })}
                    </div>
                    <div className="w-full">
                        <h1 className="text-sm mb-4">
                            Vaccines already taken
                        </h1>
                        <div className="border border-neutral-100 p-4 rounded-xl bg-white shadow-xs mb-3 text-xs">
                            No Logs Yet
                        </div>
                    </div>
                </div>
            </div>

            <div className="grid md:grid-cols-3 gap-10 md:gap-5 mt-10 md:mt-5">
                {/*Onging meds class*/}
                <div className="flex flex-col gap-3 bg-[#F5F8F3]/80 p-5 rounded-2xl relative">
                    <div className="flex justify-between items-center">
                        <p className="text-sm">Ongoing Medicine</p>
                        <button
                            className="px-3 py-1.5 text-sm font-semibold rounded-md text-[#619651] flex gap-2 items-center"
                            onClick={() => setIsOpenForm(true)}
                        >
                            <Plus size={16} /> Add Meds
                        </button>
                    </div>
                    {isOpenForm && (
                        <div className="fixed inset-0 z-60 bg-black/30 flex items-center justify-center">
                            <CreateOngoingMeds
                                onClose={() => setIsOpenForm(false)}
                                profileId={id}
                            />
                        </div>
                    )}
                    <div className="relative">
                        {healthProfile?.ongoingMedicines?.length ? (
                            healthProfile.ongoingMedicines.map((med) => (
                                <div
                                    key={med.id}
                                    className="border border-neutral-100 p-4 rounded-xl bg-white shadow-xs mb-3 text-xs"
                                >
                                    <div
                                        className="flex justify-between items-center relative"
                                    >
                                        {med.medicine.name}
                                        <div className="relative">
                                            <button
                                                onClick={() =>
                                                    setActiveMenu(
                                                        activeMenu === med.id ? null : med.id
                                                    )
                                                }
                                                className="relative"
                                            >
                                                <EllipsisVertical size={16} />
                                            </button>
                                            {activeMenu === med.id && (
                                                <div className="absolute right-0 top-full z-20 bg-white shadow-md mt-1 flex flex-col gap-2 p-2 border border-neutral-200 rounded-xl min-w-36 transition-all duration-1000">
                                                    <div className="cursor-pointer  hover:bg-neutral-100 px-2 py-0.5 rounded-sm transition-colors duration-300 ease-in-out"
                                                        onClick={() => setActiveMenu(null)}
                                                    >
                                                        Edit
                                                    </div>

                                                    <div className="cursor-pointer hover:bg-neutral-100 px-2 py-0.5 rounded-sm transition-colors duration-300 ease-in-out"
                                                        onClick={() => {
                                                            setIsOpen(true)
                                                            setActiveInfo(med.id)
                                                            setActiveMenu(null)
                                                            console.log(med.id);
                                                        }}
                                                    >
                                                        Get more info
                                                    </div>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <div
                                className="border border-neutral-100 p-4 rounded-xl my-3 bg-white shadow-xs"
                            >
                                No Ongoing Medicines
                            </div>
                        )}
                        {/*Open Info Of Ongoing Meds Modal*/}
                        {
                            isOpen && activeInfo && (
                                <div className="flex items-center justify-center fixed inset-0 bg-black/50 z-50">
                                    <InfoOngoingMeds
                                        medId={activeInfo}
                                        onClose={() => setIsOpen(false)}
                                    />
                                </div>
                            )
                        }
                    </div>
                </div>

                {/* health issuse, medical history */}
                <div className="p-5 flex flex-col gap-3 bg-[#F5F8F3]/80 rounded-2xl">
                    <div>
                        <p className="text-sm ">Ongoing Health Issue</p>
                        {isEditing ? (
                            <textarea
                                name="" id=""
                                className="border border-neutral-100 p-4 rounded-xl my-3  bg-white shadow-xs w-full"
                                value={ongoingHealthIssue ?? ""}
                                onChange={(e) => setOngoingHealthIssue(e.target.value)}
                            >
                                {healthProfile.ongoingHealthIssue}
                            </textarea>
                        ) : (
                            <div
                                className="border border-neutral-100 p-4 rounded-xl my-3 bg-white shadow-xs text-xs"
                            >
                                {healthProfile.ongoingHealthIssue ? healthProfile.ongoingHealthIssue : "No Ongoing Health Issue"}
                            </div>
                        )}
                    </div>
                    <div>
                        <p className="text-sm ">Medical History</p>
                        {isEditing ? (
                            <textarea
                                name="" id=""
                                className="border border-neutral-100 p-4 rounded-xl my-3 bg-white shadow-xs w-full"
                                value={medicalHistory ?? ""}
                                onChange={(e) => setMedicalHistory(e.target.value)}
                            >
                                {healthProfile.medicalHistory}
                            </textarea>
                        ) : (
                            <div
                                className="border border-neutral-100 p-4 rounded-xl my-3 bg-white shadow-xs text-xs"
                            >
                                {healthProfile.medicalHistory ? healthProfile.medicalHistory : "No Ongoing Health Issue"}
                            </div>
                        )}
                    </div>
                </div>

                {/* observed symptom */}
                <div className="p-5 flex flex-col gap-3 bg-[#F5F8F3]/80 rounded-2xl">
                    <p className="text-sm ">Observed Symptoms</p>
                    {isEditing ? (
                        <textarea
                            name="" id=""
                            className="border border-neutral-100 p-4 rounded-xl bg-white shadow-xs w-full"
                        >
                            {healthProfile.ongoingMedicines.map((meds) => (
                                <div key={meds.medicine.name}>
                                    {meds.medicine.name}
                                </div>
                            ))}
                        </textarea>
                    ) : (
                        <div
                            className="border border-neutral-100 p-4 rounded-xl my-3 bg-white shadow-xs text-xs"
                        >
                            {healthProfile.ongoingMedicines ? healthProfile.ongoingMedicines.map((meds) => (
                                <div key={meds.medicine.name}>
                                    {meds.medicine.name}
                                </div>
                            )) : "No Ongoing Health Issue"}
                        </div>
                    )}
                </div>
            </div>

            <div>
            </div>
        </div >
    )
}