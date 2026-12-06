import { X } from "lucide-react";
import { useOpenSideBar } from "../../../Store";

export default function SideBar() {
    const setIsOpen = useOpenSideBar((state) => state.setIsOpen);

    return (
        <div className="bg-white h-screen p-2">
            <button
                onClick={setIsOpen}
            >
                <X />
            </button>
            <ul>
                <li>HomePage</li>
                <li>  Profile</li>
                <li>Medicene Inventroy</li>
            </ul>
        </div>
    )
}