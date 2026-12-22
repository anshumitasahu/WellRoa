import { useMutation } from "@tanstack/react-query";
import { X } from "lucide-react";
import type { HealthProfileQuery, HealthProfileType } from "../../../types/types";
import axios from "axios";
import { API_ROUTES } from "../../../lib/api";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function CreateHealthProfile() {
    const [name, setName] = useState("")
    const [dateOfBirth, setDateOfBirth] = useState("");
    const [type, setType] = useState<HealthProfileType>();
    const [ongoingHealthIssue, setOngoingHealthIssue] = useState("");
    const [medicalHistory, setMedicalHistory] = useState("");
    const [symptoms, setSymptoms] = useState("");
    const [gender, setGender] = useState("");
    const [bloodGroup, setBloodGroup] = useState("");

    const [isNext, setIsNext] = useState(false);

    const createHealthProfile = useMutation({
        mutationFn: async (data: HealthProfileQuery) => {
            const res = await axios.post<Response>(API_ROUTES.HEALTHPROFILE.POST, data, {
                withCredentials: true
            });
            return res.data;
        },
        onSuccess: () => {
            alert("Members Created Successfully");

            setName("");
            setDateOfBirth("");
            setMedicalHistory("");
            setOngoingHealthIssue("");

            setIsNext(false)
        }
    })

    const handleCreateHealthProfile = () => {
        if (!dateOfBirth || !type || !name) {
            return alert("Enter detailes")
        };

        createHealthProfile.mutate({
            name,
            dateOfBirth,
            type,
            ongoingHealthIssue,
            medicalHistory,
            symptoms,
            gender,
            bloodGroup
        })
    }

    const isNotValid = !name || !type || !dateOfBirth;

    const profileTypes: HealthProfileType[] = ["HUMAN", "PET"];

    const navigate = useNavigate();

    return (
        <div>
            <div className="p-4 flex flex-col items-center">
                <div className="flex gap-2 items-center border-b border-neutral-300 mb-8 pb-8 w-full">
                    <X
                        onClick={() => navigate(-1)}
                    />
                    <h1>
                        Create Member
                    </h1>
                </div>
                <div className="w-full max-w-xs mx-auto mb-10">
                    <div className="flex items-center justify-center px-10">
                        <div className="bg-[#32cd32] w-4 h-4 rounded-full z-10" />
                        <div className="relative flex-1 h-0.5  bg-neutral-300">
                            <div
                                className="transition-colors duration-300 ease-in-out"
                                style={{
                                    backgroundColor: isNext ? "#32cd32" : undefined,
                                }}
                            />
                        </div>
                        <div
                            className="bg-neutral-300 w-4 h-4 rounded-full transition-colors duration-500 ease-in-out z-10"
                            style={{
                                backgroundColor: isNext ? "#32cd32" : undefined,
                            }}
                        />

                    </div>
                    <div className="flex justify-between text-sm mt-2">
                        <span className="text-sm mt-2 text-neutral-800">Members Details</span>
                        <span className={`transition-colors duration-300 ${isNext ? "text-sm mt-2" : "text-neutral-500"}`}>Additional Details</span>
                    </div>
                </div>
                <div
                    className="border border-neutral-300 rounded-xl p-6 mt-3 w-200"
                    style={{
                        display: isNext ? "none" : "block"
                    }}
                >
                    <div className="mb-4 border-b border-neutral-300 pb-3">
                        <h1 className="text-xl">
                            Member Details
                        </h1>
                        <span className="text-xs text-neutral-500">Add Member Details</span>
                    </div>
                    <div>
                        <div className="mb-2">
                            <p className="text-xs text-neutral-500 mb-1">Name</p>
                            <input
                                className="outline-0 border border-neutral-700/60 focus:border-neutral-700 rounded-md px-3 py-1.5"
                                placeholder="e.g. Jeff Bezos"
                                type="text"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                            />
                        </div>
                        <div className="mb-2">
                            <p className="text-xs text-neutral-500 mb-1">Date Of Birth</p>
                            <input
                                type="date"
                                className="outline-0 border border-neutral-700/60 focus:border-neutral-700 rounded-md px-3 py-1.5 text-sm"
                                value={dateOfBirth}
                                onChange={(e) => setDateOfBirth(e.target.value)}
                            />
                        </div>
                        <div className="mb-2">
                            <p className="text-xs text-neutral-500">Gender</p>
                            <div className="flex gap-4">
                                <label
                                    htmlFor="Male"
                                    className="flex items-center gap-1"
                                >
                                    <input type="radio" id="Male" name="Gender" value="Male" className="accent-green-400" />
                                    Male
                                </label>

                                <label
                                    htmlFor="Female"
                                    className="flex items-center gap-1"
                                >
                                    <input type="radio" id="Female" name="Gender" value="Female" className="accent-green-400" />
                                    Female
                                </label>

                                <label
                                    htmlFor="Others"
                                    className="flex items-center gap-1"
                                >
                                    <input type="radio" id="Others" name="Gender" value="Others" className="accent-green-400" required />
                                    Others
                                </label>
                            </div>
                        </div>
                        <div className="mb-2">
                            <p className="text-xs text-neutral-500 mb-1"> Account Type</p>
                            <select
                                className="border border-neutral-700/60 focus:border-neutral-700 rounded-md px-3 py-1.5 text-sm w-60"
                                name="type"
                                id="type"
                                value={type}
                                onChange={(e) => setType(e.target.value as HealthProfileType)}
                            >
                                <option value="">Select</option>
                                {profileTypes.map((type) => (
                                    <option key={type} value={type}>
                                        {type}
                                    </option>
                                ))}
                            </select>
                        </div>
                    </div>
                    <div className="mt-6 border-t border-neutral-300 flex justify-end"
                    >
                        <button
                            onClick={() => setIsNext(true)}
                            disabled={isNotValid}
                            className="px-4 py-2 bg-[#9BE5AA] mt-4 rounded-md enabled:cursor-pointer text-black text-shadow-sm text-shadow-white font-bold shadow-sm enabled:hover:translate-y-0.5 transition-all duration-500 ease-in-out enabled:hover:bg-[#32cd32]/60 disabled:bg-[#9be5aa]/50 disabled:cursor-no-drop"
                        >
                            Next
                        </button>
                    </div>
                </div>
                {isNext && (
                    <div
                        className="border border-neutral-300 rounded-lg p-6 mt-3 w-200"
                    >
                        <div className="mb-4 border-b border-neutral-300 pb-3">
                            <h1 className="text-xl">
                                Additional Details
                            </h1>
                            <span className="text-xs text-neutral-500">Add Member Details (optional)</span>
                        </div>
                        <div>
                            <div className="mb-2">
                                <p className="text-xs text-neutral-500 mb-1">Health Issues</p>
                                <textarea
                                    className="outline-0 border border-neutral-700/60 focus:border-neutral-700 rounded-md px-3 py-1.5 min-h-15 max-h-35"
                                    value={ongoingHealthIssue}
                                    onChange={(e) => setOngoingHealthIssue(e.target.value)}
                                />
                            </div>
                            <div className="mb-2">
                                <p className="text-xs text-neutral-500 mb-1">Medical History</p>
                                <textarea
                                    className="outline-0 border border-neutral-700/60 focus:border-neutral-700 rounded-md px-3 py-1.5 min-h-15 max-h-35"
                                    value={medicalHistory}
                                    onChange={(e) => setMedicalHistory(e.target.value)}
                                />
                            </div>
                        </div>
                        <div className="mt-6 border-t border-neutral-300 flex justify-end gap-3">
                            <button
                                onClick={() => setIsNext(false)}
                                className="px-4 py-2 bg-neutral-200 mt-4 rounded-md cursor-pointer text-black text-shadow-sm text-shadow-white font-bold shadow-sm hover:translate-y-0.5 transition-all duration-500 ease-in-out hover:bg-neutral-300"
                            >
                                Prev
                            </button>
                            <button
                                onClick={handleCreateHealthProfile}
                                className="px-4 py-2 bg-[#9BE5AA] mt-4 rounded-md cursor-pointer text-black text-shadow-sm text-shadow-white font-bold shadow-sm hover:translate-y-0.5 transition-all duration-500 ease-in-out hover:bg-[#32cd32]/60"
                            >
                                Submit
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    )
}