import { ArrowUpRight, Bell, PawPrint, TextAlignJustify, User } from "lucide-react"
import SideBar from "../sideBar";
import { useOpenSideBar } from "../../../Store";
import { useGetUsersQuery } from "../../utils/GetUsers";



export default function HomePage() {
    const isOpen = useOpenSideBar((state) => state.isOpen)
    const setIsOpen = useOpenSideBar((state) => state.setIsOpen)

    const { data, isLoading, isError } = useGetUsersQuery();

    const user = data?.data ?? null;

    if (isLoading) return <div className="p-4 text-center">Loading...</div>;
    if (isError) return <div className="p-4 text-center text-red-500">Failed to load user</div>;

    return (
        <div className="relative bg-[url('./bg.png')] bg-cover bg-cneter bg-no-repeat h-screen w-screen bg-fixed">
            <div className="p-2 pb-10 flex justify-between items-center">
                <button
                    onClick={setIsOpen}
                    className={`transition-transform duration-300 ${isOpen ? "scale-0 pointer-events-none" : "scale-100"
                        }`}
                >
                    <TextAlignJustify />
                </button>

                <div
                    className={`top-0 left-0 absolute transition-transfrom duration-300 ease-in-out ${isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
                        }`}
                >
                    <SideBar />
                </div>

                <div className="text-center">
                    <h1 className="text-2xl font-bold text-[#38533d]">
                        WellRoa
                    </h1>
                    <p className="text-xs">
                        Your Family's health, in one place
                    </p>
                </div>
                <button
                    onClick={() => alert("button clicked")}
                >
                    <Bell />
                </button>
            </div>
            <div className="p-3 rounded-4xl -mt-5 bg-white/90 h-full m-3">
                <div>
                    <h1 className="font-bold text-2xl text-center pt-2">
                        Welcome, {user?.name.split(" ")[0]}!
                    </h1>
                </div>
                <div>
                    <h2 className="p-2 text-bold">
                        Profiles:
                    </h2>
                    <div className="grid grid-cols-2 gap-3 justify-center items-center w-full">
                        <div className="rounded-2xl p-3 flex justify-between items-center bg-[#e5f1e8]/40">
                            <div className="flex gap-3 items-center">
                                <User />
                                <div>
                                    <div className="font-bold flex gap-1 items-center">
                                        <p>Sukanti </p>
                                        <ArrowUpRight color="#bdbbbb" size={20} />
                                    </div>
                                    <p className="text-neutral-400 text-xs">
                                        Member 1
                                    </p>
                                </div>
                            </div>
                        </div>
                        <div className="rounded-2xl p-3 flex justify-between items-center bg-[#e5f1e8]/40">
                            <div className="flex gap-3 items-center">
                                <User />
                                <div>
                                    <div className="font-bold flex gap-1">
                                        Devki <ArrowUpRight color="#bdbbbb" />
                                    </div>
                                    <p>
                                        Member 2
                                    </p>
                                </div>
                            </div>

                        </div>
                        <div className="rounded-2xl p-3 flex justify-between items-center bg-[#e5f1e8]/40">
                            <div className="flex gap-3 items-center">
                                <User />
                                <div>
                                    <div className="font-bold flex gap-1">
                                        Prativa <ArrowUpRight color="#bdbbbb" />
                                    </div>
                                    <p>
                                        Member 3
                                    </p>
                                </div>
                            </div>
                        </div>
                        <div className="rounded-2xl p-3 flex justify-between items-center bg-[#e5f1e8]/40">
                            <div className="flex gap-3 items-center">
                                <PawPrint />
                                <div>
                                    <div className="font-bold flex gap-1">
                                        Kitty <ArrowUpRight color="#bdbbbb" />
                                    </div>
                                    <p>
                                        Member 4
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="mt-4">
                    <h2 className="p-2 text-semibold">
                        Medicine Inventory:
                    </h2>
                    <div className="border p-2">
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
        </div>
    )
}