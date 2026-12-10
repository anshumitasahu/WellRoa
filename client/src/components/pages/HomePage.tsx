import { ArrowUpRight, Bell, ChevronRight, Plus, User } from "lucide-react"
import { useGetUsersQuery } from "../../utils/GetUsers";
import { useGetHealthProfile } from "../../utils/GetHealthProfile";
import { useGetMedicinesQuery } from "../../utils/GetMedicines";
import { useNavigate } from "react-router-dom";

export default function HomePage() {
    const navigate = useNavigate();

    const { data: userResponse } = useGetUsersQuery();
    const { data: healthProfileResponse } = useGetHealthProfile()
    const { data: medicineResponse } = useGetMedicinesQuery();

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

    const handleTypeCase = (word: string) => {
        if (!word) return null;
        return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
    }
    return (
        <div className="p-4">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold">
                        Welcome {userResponse?.data.name.split(" ")[0]}!
                    </h1>
                </div>
                <div className="flex gap-2 items-center justify-center">
                    <User size={30} className="p-1" onClick={() => navigate("/me")} fill="black" />
                    <Bell size={30} className="p-1" fill="black" />
                </div>
            </div>
            <div className="mt-10">
                <div className="flex gap-3 w-full items-center justify-between mt-4 h-40">
                    {healthProfileResponse?.data?.slice(0, 4).map(u => {
                        return (
                            <div
                                key={u.id}
                                className="flex gap-2 items-center p-2 bg-[#fbfdfb] rounded-md w-full h-full shadow-sm hover:bg-[#edfaed] transition-colors duration-1000 ease-in-out"
                                onClick={() => navigate(`/healthProfile/${u.id}`)}
                            >
                                <img src="./avatar.jpeg" alt="avatar" className="w-31 h-full rounded-md" />
                                <div>
                                    <p className="font-bold">
                                        {u.name}
                                    </p>
                                    <p className="text-sm">
                                        {handleTypeCase(u.type)}
                                    </p>
                                    <p className="text-neutral-500 text-sm">
                                        {calculateAge(u.dateOfBirth)}
                                    </p>
                                </div>
                            </div>
                        )
                    })}
                    <button
                        className="p-3 text-neutral-300 hover:text-neutral-900"
                        onClick={() => navigate('/healthProfile')}
                    >
                        <ChevronRight />
                    </button>
                </div>
                <div className="flex gap-3 mt-5 h-25">
                    <div
                        className="p-4 bg-[#edf5ed] rounded-md w-[25%] hover:translate-y-1 transition-all duration-500"
                        onClick={() => navigate("/medicine-inventory")}
                    >
                        <div className="flex gap-3 items-center justify-between">
                            <p className="text-xl">Medicines</p>
                            <ArrowUpRight className="text-neutral-400 hover:text-neutral-700" size={20} />
                        </div>
                        <p>Total Medicines: {medicineResponse?.count}</p>
                    </div>
                    <div
                        className="p-4 bg-[#edf5ed] rounded-md w-[25%] hover:translate-y-1 transition-all duration-500"
                    >
                        <div className="flex gap-3 items-center justify-between">
                            <p className="text-xl">
                                Vaccines
                            </p>
                            <ArrowUpRight className="text-neutral-400 hover:text-neutral-700" size={20} />
                        </div>
                        <p>2/30</p>
                    </div>
                </div>
            </div>
        </div>
    )
}