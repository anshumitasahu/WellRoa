import { Bell, MoveRight, PawPrint, TextAlignJustify, User } from "lucide-react"

export default function HomePage() {
    return (
        <div className="">
            <div className="p-2 pb-10 flex justify-between items-center bg-[url('./images.jpeg')] bg-cover bg-cneter bg-no-repeat">
                <TextAlignJustify />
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
                    <h2 className="body">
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