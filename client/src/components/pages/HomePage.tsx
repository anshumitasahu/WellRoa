import { ArrowUpRight, Bell, ChevronRight, Plus, User } from "lucide-react"
import { useGetUsersQuery } from "../../utils/GetUsers";
import { useGetHealthProfile } from "../../utils/GetHealthProfile";
import { useGetMedicinesQuery } from "../../utils/GetMedicines";
import { useNavigate } from "react-router-dom";
import { useGetVaccine } from "./VaccinesTable";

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

    const { data: vaccineRespone } = useGetVaccine();
    const vaccine = vaccineRespone?.data ?? []

    // const doseNumberinArray = vaccine.map((dose) => {
    //     return dose.vaccineDoses.length
    // })
    // const doseNumber = doseNumberinArray.reduce((acc, curr) => acc + curr, 0)


    // console.log(doseNumber)
    return (
        <div className="p-12">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold flex gap-4">
                        Welcome
                        <span className="font-normal italic text-green-600">{userResponse?.data.name.split(" ")[0]}</span>
                    </h1>
                </div>
                <div className="flex gap-2 items-center justify-center">
                    <User size={30} className="p-1" onClick={() => navigate("/me")} fill="black" />
                    <Bell size={30} className="p-1" fill="black" />
                </div>
            </div>
            <div className="mt-16">
                <div className="flex gap-3 w-full items-center justify-between mt-4 h-37.5">
                    {healthProfileResponse?.data?.slice(0, 4).map(u => {
                        return (
                            <div
                                key={u.id}
                                className="flex gap-4 items-center p-4 bg-green-100 rounded-lg w-full h-full shadow-sm hover:bg-green-200 transition-all duration-300 ease-in-out hover:shadow-md hover:-translate-y-10px"
                                onClick={() => navigate(`/healthProfile/${u.id}`)}
                            >
                                <div className="aspect-square h-full overflow-hidden rounded-lg">
                                    <img src="./avatar.jpeg" alt="avatar" className="w-full h-full object-cover" />
                                </div>
                                <div className="h-full">
                                    <p className="font-bold text-lg">
                                        {u.name}
                                    </p>
                                    <p className="text-xs">
                                        {handleTypeCase(u.type)}
                                    </p>
                                    <p className="text-neutral-500 text-xs">
                                        {calculateAge(u.dateOfBirth)}
                                    </p>
                                </div>
                            </div>
                        )
                    })}
                    <button
                        className="p-4 h-full bg-gray-100 text-neutral-600 hover:text-green-600 hover:bg-green-200 transition-colors duration-300 rounded-lg"
                        onClick={() => navigate('/healthProfile')}
                    >
                        <Plus />
                    </button>
                </div>
                <div className="flex gap-3 mt-8 h-25">
                    <div
                        className="p-4 bg-[#edf5ed] rounded-lg w-[25%] hover:translate-y-1 transition-all duration-500"
                        onClick={() => navigate("/medicine-inventory")}
                    >
                        <div className="flex gap-3 items-center justify-between">
                            <p className="text-xl">Medicines</p>
                            <ArrowUpRight className="text-neutral-400 hover:text-neutral-700" size={20} />
                        </div>
                        <p>Total Medicines: {medicineResponse?.count}</p>
                    </div>
                    <div
                        className="p-4 bg-[#edf5ed] rounded-lg w-[25%] hover:translate-y-1 transition-all duration-500"
                    >
                        <div className="flex gap-3 items-center justify-between">
                            <p className="text-xl">
                                Vaccines
                            </p>
                            <ArrowUpRight className="text-neutral-400 hover:text-neutral-700" size={20}
                                onClick={() => navigate("/vaccine")}
                            />
                        </div>
                        <p>{vaccine.length}</p>
                    </div>
                </div>
            </div>
        </div>
    )
}