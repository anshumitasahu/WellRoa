import { useQuery } from "@tanstack/react-query"
import axios from "axios"
import { Bell, MoveRight, PawPrint, TextAlignJustify, User } from "lucide-react"
import type { UserQueryResponse } from "../../types/types"
import { API_ROUTES } from "../../lib/api"
import SideBar from "./sideBar";
import { useOpenSideBar } from "../../../Store";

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

export default function HomePage() {
    const isOpen = useOpenSideBar((state) => state.isOpen)
    const setIsOpen = useOpenSideBar((state) => state.setIsOpen)

    const { data, isLoading, isError } = useGetUsersQuery();

    const user = data?.data ?? null;

    if (isLoading) return <div className="p-4 text-center">Loading...</div>;
    if (isError) return <div className="p-4 text-center text-red-500">Failed to load user</div>;

    return (
        <div className="relative">
            <div className="pt-2 pb-10 flex justify-between items-center bg-[url('./images.jpeg')] bg-cover bg-cneter bg-no-repeat">
                <button
                    onClick={setIsOpen}
                    style={{
                        scale: isOpen ? "0" : "1"
                    }}
                >
                    <TextAlignJustify />
                </button>
                {isOpen &&
                    <div className="top-0 left-0 absolute">
                        <SideBar />
                    </div>
                }
                <div className="text-center">
                    <h1 className="text-2xl font-bold text-[#38533d]">
                        WellRoa
                    </h1>
                    <p className="text-xs">
                        Manage Family, pets and medicine
                    </p>
                </div>
                <button
                    onClick={() => alert("button clicked")}
                >
                    <Bell />
                </button>
            </div>
            <div className="p-3 rounded-t-4xl -mt-5 bg-white">
                <div>
                    <h2 className="p-2 text-semibold">
                        Profiles:
                    </h2>
                    <div className="flex flex-col gap-3">
                        <div className="border rounded-2xl p-3 flex justify-between items-center">
                            <div className="flex gap-3 items-center">
                                <User />
                                <div>
                                    <p className="font-bold">
                                        Sukanti Pal
                                    </p>
                                    <p>
                                        Member 1
                                    </p>
                                </div>
                            </div>
                            <MoveRight />
                        </div>
                        <div className="border rounded-2xl p-3 flex justify-between items-center">
                            <div className="flex gap-3 items-center">
                                <User />
                                <div>
                                    <p className="font-bold">
                                        Prativa Devi
                                    </p>
                                    <p>
                                        Member 2
                                    </p>
                                </div>
                            </div>
                            <MoveRight />
                        </div>
                        <div className="border rounded-2xl p-3 flex justify-between items-center">
                            <div className="flex gap-3 items-center">
                                <User />
                                <div>
                                    <p className="font-bold">
                                        Devki Kumari
                                    </p>
                                    <p>
                                        Member 3
                                    </p>
                                </div>
                            </div>
                            <MoveRight />
                        </div>
                        <div className="border rounded-2xl p-3 flex justify-between items-center">
                            <div className="flex gap-3 items-center">
                                <PawPrint />
                                <div>
                                    <p className="font-bold">
                                        Kitty
                                    </p>
                                    <p>
                                        Member 4
                                    </p>
                                </div>
                            </div>
                            <MoveRight />
                        </div>
                    </div>
                </div>
                <div>
                    <h2>
                        Medicine Inventory:
                    </h2>
                    <div>
                        Total Medicines:
                        12
                    </div>
                    <div>
                        <h3>
                            Recent Medicines:
                        </h3>
                        <ul>
                            <li>
                                paracetamol
                            </li>
                            <li>
                                citrazine
                            </li>
                            <li>
                                O2M
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    )
}