import { X } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import type { MedicineQuery, MedicineUnit } from "../../types/types";
import { useMutation } from "@tanstack/react-query";
import axios from "axios";
import { API_ROUTES } from "../../lib/api";

export default function CreateMedicine() {
    const [name, setName] = useState("");
    const [genericName, setGenericName] = useState("");
    const [dateOfManufacture, setDateOfManufacture] = useState("");
    const [dateOfExpiry, setDateOfExpiry] = useState("");
    const [usage, setUsage] = useState("");
    const [quantityType, setQuantityType] = useState<MedicineUnit>("TABLETS");
    const [initialQuantity, setInitialQty] = useState(1);
    const [remainingQuantity, setRemainingQty] = useState(1);
    const [conditionTreated, setConditionTreated] = useState("");

    const [isNext, setIsNext] = useState(false)

    const MedicineUnit: MedicineUnit[] = ["TABLETS", "ML", "PACKETS", "BOTTLES"]

    const createMedicine = useMutation({
        mutationFn: async (data: MedicineQuery) => {
            const res = await axios.post<Response>(API_ROUTES.MEDICINE.POST, data, {
                withCredentials: true
            });
            return res.data;
        },
        onSuccess: () => {
            alert("Medicine created successfully")

            setName("")
            setGenericName("");
            setDateOfManufacture("");
            setDateOfExpiry("");
            setUsage("");
            setInitialQty(1);
            setRemainingQty(1);
            setConditionTreated("")
        }
    })

    const handleCreateMedicine = () => {
        createMedicine.mutate({
            name,
            genericName,
            dateOfManufacture,
            dateOfExpiry,
            usage,
            quantityType,
            initialQuantity,
            remainingQuantity,
            conditionTreated
        })
    }



    const navigate = useNavigate();
    return (
        <div className="flex flex-col items-center bg-[#fffffe] h-screen overflow-hidden">
            <div className="flex gap-2 items-center border-b border-neutral-300 mb-8 pb-8  p-4 w-full bg-white">
                <X
                    onClick={() => navigate(-1)}
                />
                <h1 className="text-xl">
                    Create Medicine
                </h1>
            </div>
            <div>
                <div className="flex items-center justify-center mb-10">
                    <div className="flex flex-col items-center">
                        <div className="bg-[#32cd32] w-4 h-4 rounded-full" />
                        <span className="text-sm mt-2">Medicine Details</span>
                    </div>

                    <div
                        className="w-32 h-0.5 -mt-6 bg-neutral-300 transition-colors duration-300 ease-in-out"
                        style={{
                            backgroundColor: isNext ? "#32cd32" : undefined,
                        }}
                    />

                    <div className="flex flex-col items-center">
                        <div
                            className="bg-neutral-300 w-4 h-4 rounded-full transition-colors duration-500 ease-in-out"
                            style={{
                                backgroundColor: isNext ? "#32cd32" : undefined,
                            }}
                        />
                        <span className="text-sm mt-2">Additional Details</span>
                    </div>
                </div>
            </div>
            <div
                className="bg-white rounded-xl p-6 mt-3 w-200 shadow-sm"
                style={{
                    display: isNext ? "none" : "block"
                }}
            >
                <div className="mb-4 border-b border-neutral-300 pb-3">
                    <h1 className="text-xl">
                        Medicine Details
                    </h1>
                    <span className="text-xs text-neutral-500">Add medicine Details</span>
                </div>
                <div>
                    <div className="mb-2">
                        <p className="text-xs text-neutral-500 mb-1">Name</p>
                        <input
                            className="outline-none border border-neutral-300 focus:border-[#38533D] focus:ring-4 focus:ring-[#38533D]/10 rounded-md px-3 py-1.5 min-w-80 transition-all duration-200 ease-in-out"
                            placeholder="e.g. Dolo 65"
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                        />
                    </div>
                    <div className="mb-2">
                        <p className="text-xs text-neutral-500 mb-1">Generic Name</p>
                        <input
                            className="outline-none border border-neutral-300 focus:border-[#38533D] focus:ring-4 focus:ring-[#38533D]/10 rounded-md px-3 py-1.5 min-w-80 transition-all duration-200 ease-in-out"
                            type="text"
                            placeholder="e.g. Paracetamol (Acetaminophen)"
                            value={genericName}
                            onChange={(e) => setGenericName(e.target.value)}
                            required
                        />
                    </div>
                    <div className="mb-2">
                        <p className="text-xs text-neutral-500 mb-1">Manufacturing Date</p>
                        <input
                            type="Date"
                            className="outline-none border border-neutral-300 focus:border-[#38533D] focus:ring-4 focus:ring-[#38533D]/10 rounded-md px-3 py-1.5 min-w-80 transition-all duration-200 ease-in-out"
                            value={dateOfManufacture}
                            onChange={(e) => setDateOfManufacture(e.target.value)}
                            required
                        />
                    </div>
                    <div className="mb-2">
                        <p className="text-xs text-neutral-500">Expiry Date</p>
                        <input
                            type="date"
                            className="outline-none border border-neutral-300 focus:border-[#38533D] focus:ring-4 focus:ring-[#38533D]/10 rounded-md px-3 py-1.5 min-w-80 transition-all duration-200 ease-in-out"
                            value={dateOfExpiry}
                            onChange={(e) => setDateOfExpiry(e.target.value)}
                            required
                        />
                    </div>
                    <div className="mb-2">
                        <p className="text-xs text-neutral-500 mb-1"> Use Case Of the medicine</p>
                        <textarea
                            className="outline-none border border-neutral-300 focus:border-[#38533D] focus:ring-4 focus:ring-[#38533D]/10 rounded-md px-3 py-1.5 min-w-80 transition-all duration-200 ease-in-out"
                            value={usage}
                            onChange={(e) => setUsage(e.target.value)}
                        />
                    </div>
                </div>
                <div className="mt-6 border-t border-neutral-300 flex justify-end"
                >
                    <button
                        onClick={() => setIsNext(true)}
                        className="px-4 py-2 bg-[#9BE5AA] mt-4 rounded-md enabled:cursor-pointer text-black text-shadow-sm text-shadow-white font-bold shadow-sm enabled:hover:translate-y-0.5 transition-all duration-500 ease-in-out enabled:hover:bg-[#32cd32]/60 disabled:bg-[#9be5aa]/50 disabled:cursor-no-drop"
                    >
                        Next
                    </button>
                </div>
            </div>
            {isNext && (
                <div
                    className="rounded-lg p-6 mt-3 w-200 bg-white shadow-sm"
                >
                    <div className="mb-2">
                        <p className="text-xs text-neutral-500 mb-1">Qunatity Type</p>
                        <select
                            name="type"
                            id="type"
                            className="outline-none border border-neutral-300 focus:border-[#38533D] focus:ring-4 focus:ring-[#38533D]/10 rounded-md px-3 py-1.5 min-w-80 transition-all duration-200 ease-in-out"
                            value={quantityType}
                            onChange={(e) => setQuantityType(e.target.value as MedicineUnit)}
                        >
                            {MedicineUnit.map((type) => (
                                <option
                                    key={type}
                                    value={type}
                                >
                                    {type}
                                </option>
                            ))}
                        </select>
                    </div>
                    <div className="mb-2">
                        <p className="text-xs text-neutral-500 mb-1">Initial Quantity</p>
                        <input
                            type="text"
                            className="outline-none border border-neutral-300 focus:border-[#38533D] focus:ring-4 focus:ring-[#38533D]/10 rounded-md px-3 py-1.5 min-w-80 transition-all duration-200 ease-in-out"
                            value={initialQuantity}
                            onChange={(e) => setInitialQty(Number(e.target.value))}
                        />
                    </div>
                    <div className="mb-2">
                        <p className="text-xs text-neutral-500 mb-1">Remaining Quanity</p>
                        <input
                            type="text"
                            className="outline-none border border-neutral-300 focus:border-[#38533D] focus:ring-4 focus:ring-[#38533D]/10 rounded-md px-3 py-1.5 min-w-80 transition-all duration-200 ease-in-out"
                            value={remainingQuantity}
                            onChange={(e) => setRemainingQty(Number(e.target.value))}
                        />
                    </div>
                    <div className="mb-2">
                        <p className="text-xs text-neutral-500 mb-1">Condition Treated</p>
                        <textarea
                            className="outline-none border border-neutral-300 focus:border-[#38533D] focus:ring-4 focus:ring-[#38533D]/10 rounded-md px-3 py-1.5 min-w-80 transition-all duration-200 ease-in-out"
                            value={conditionTreated}
                            onChange={(e) => setConditionTreated(e.target.value)}
                        />
                    </div>
                    <div className="mt-6 border-t border-neutral-300 flex justify-end gap-3">
                        <button
                            onClick={() => setIsNext(false)}
                            className="px-4 py-2 bg-neutral-200 mt-4 rounded-md cursor-pointer text-black text-shadow-sm text-shadow-white font-bold shadow-sm hover:translate-y-0.5 transition-all duration-500 ease-in-out hover:bg-neutral-300"
                        >
                            Prev
                        </button>
                        <button
                            onClick={handleCreateMedicine}
                            className="px-4 py-2 bg-[#9BE5AA] mt-4 rounded-md cursor-pointer text-black text-shadow-sm text-shadow-white font-bold shadow-sm hover:translate-y-0.5 transition-all duration-500 ease-in-out hover:bg-[#32cd32]/60"
                        >
                            Submit
                        </button>
                    </div>
                </div>
            )}
        </div>
    )
}