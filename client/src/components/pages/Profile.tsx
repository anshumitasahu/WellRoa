import { ArrowLeft, EllipsisVertical } from "lucide-react";
import { useGetUsersQuery } from "../../utils/GetUsers";
import { useNavigate } from "react-router-dom";
import { useGetHealthProfile } from "../../utils/GetHealthProfile";
import { useState } from "react";

export default function Profile() {
    const [isOpen, setIsOpen] = useState(false);

    const { data, isLoading, isError } = useGetUsersQuery();
    const { data: healthProfileResponse } = useGetHealthProfile();

    const user = data?.data ?? null;
    const healthProfile = healthProfileResponse?.data

    const navigate = useNavigate();

    if (isLoading) {
        <p>isLoading..</p>
    }

    if (isError) {
        <p>Error Fecthing PRofile</p>
    }

    return (
        <div className="relative bg-[url('./bg.png')] bg-cover w-screen bg-fixed h-screen overflow-hidden p-4">
            <ArrowLeft onClick={() => navigate(-1)} />
            <div className="flex items-center p-4 pb-5 justify-between relative w-full">
                <div className="w-full">
                    <img src="/Avatar1.jpeg" alt="" className="border-3 border-white shadow-black shadow-md rounded-full absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1 z-1 w-50" />
                </div>
            </div>
            <div
                className="bg-white h-full rounded-2xl m-4 pt-25 mt-20 p-10 relative"
            >
                <EllipsisVertical
                    className="absolute top-10 right-10"
                    onClick={() => setIsOpen(!isOpen)}
                />
                {isOpen && (
                    <div className="absolute right-10 top-20 bg-white shadow-md flex flex-col gap-2 p-2 border border-neutral-200 rounded-xl">
                        <div className="border-b border-neutral-200 pb-2">
                            Change Password
                        </div>
                        <div className="border-b border-neutral-200 pb-2">
                            Edit Profile
                        </div>
                        <div>
                            Log Out
                        </div>
                    </div>
                )}
                <div className="text-4xl italic text-green-700 font-semibold pb-8 border-b border-neutral-200">
                    Hey {user?.name.split(" ")[0]}!
                </div>
                <div className="mt-10 flex gap-10">
                    <div className="bg-green-400/10 p-6 rounded-xl shadow-md">
                        <div className="border-b border-neutral-400 text-lg font-semibold mb-3">
                            Members associated ({healthProfile?.length})
                        </div>
                        <ul className="mt-2 text-sm">
                            {healthProfile?.map((memb) => (
                                <li className="list-none">
                                    {memb.name}
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div className="bg-green-400/10 p-10 rounded-xl shadow-md w-full grid grid-cols-2 gap-6">
                        <div className="bg-white px-4 py-2 rounded-xl shadow-xs">
                            <p className="font-semibold">Name:</p>
                            <p className="text-lg">{user?.name}</p>
                        </div>
                        <div className="bg-white px-4 py-2 rounded-xl shadow-xs ">
                            <p className="font-semibold">E-Mail:</p>
                            <p className="text-lg">{user?.email}</p>
                        </div>
                        <div className="bg-white px-4 py-2 rounded-xl shadow-xs">
                            <p className="font-semibold">Gender:</p>
                            <p className="text-lg">Female</p>
                        </div>
                        <div className="bg-white px-4 py-2 rounded-xl shadow-xs">
                            <p className="font-semibold">Date Of Birth:</p>
                            <p className="text-lg">13 april 2008</p>

                        </div>
                    </div>
                </div>
            </div>
        </div >
    )
}