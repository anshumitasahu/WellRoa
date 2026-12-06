import { X } from "lucide-react";
import { useOpenSideBar } from "../../Store";
import { NavLink } from "react-router-dom";

export default function SideBar() {
    const setIsOpen = useOpenSideBar((state) => state.setIsOpen);

    return (
        <div className="bg-white h-screen p-2">
            <button
                onClick={setIsOpen}
                className="py-2"
            >
                <X />
            </button>
            <ul className="flex flex-col gap-3">
                <li>
                    <button onClick={setIsOpen}>
                        <NavLink to="/home">
                            HomePage
                        </NavLink>
                    </button>
                </li>
                <li>
                    <button onClick={setIsOpen}>
                        <NavLink to="/me">
                            Profile
                        </NavLink>
                    </button>
                </li>
                <li>
                    <button onClick={setIsOpen}>
                        <NavLink to="/medicine-inventory">
                            Medicene Inventroy
                        </NavLink>
                    </button>
                </li>
            </ul>
        </div>
    )
}