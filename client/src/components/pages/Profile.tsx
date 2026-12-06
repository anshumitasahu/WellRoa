import { Bell, TextAlignJustify } from "lucide-react";
import SideBar from "../sideBar";
import { useOpenSideBar } from "../../../Store";
import { useGetUsersQuery } from "../../utils/GetUsers";

export default function Profile() {
    const isOpen = useOpenSideBar((state) => state.isOpen);
    const setIsOpen = useOpenSideBar((state) => state.setIsOpen)

    const { data, isLoading, isError } = useGetUsersQuery();

    const user = data?.data ?? null;

    return (
        <div className="relative bg-[url('./bg.png')] bg-cover bg-cneter bg-no-repeat h-screen w-screen bg-fixed">
            <div className="p-2 pb-10 flex justify-between items-center">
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
                        Profile
                    </h1>
                    <p className="text-xs">
                        Manage your profile
                    </p>
                </div>
                <button
                    onClick={() => alert("button clicked")}
                >
                    <Bell />
                </button>
            </div>
            <div className="p-4 font-bold text-xl">
                {user?.name}
            </div>
        </div>
    )
}