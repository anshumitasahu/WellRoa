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
        <div className="p-4 flex flex-col items-center">
            <div className="flex gap-2 items-center border-b border-neutral-300 mb-8 pb-8 w-full">
                <X
                    onClick={() => navigate(-1)}
                />
                <h1>
                    Create Medicine
                </h1>
            </div>
            <div>
                <div>
                    <p>Name of the medicine</p>
                    <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                    />
                </div>
                <div>
                    <p>Generic Name</p>
                    <input
                        type="text"
                        value={genericName}
                        onChange={(e) => setGenericName(e.target.value)}
                    />
                </div>
                <div>
                    <p>Manufacture Date</p>
                    <input
                        type="text"
                        value={dateOfManufacture}
                        onChange={(e) => setDateOfManufacture(e.target.value)}
                    />
                </div>
                <div>
                    <p>Expiry Date</p>
                    <input
                        type="text"
                        value={dateOfExpiry}
                        onChange={(e) => setDateOfExpiry(e.target.value)}
                    />
                </div>
                <div>
                    <p>Use Case Of the medicine</p>
                    <input
                        type="text"
                        value={usage}
                        onChange={(e) => setUsage(e.target.value)}
                    />
                </div>
                <div>
                    <p>Qunatity Type</p>
                    <select
                        name="type"
                        id="type"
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
                <div>
                    <p>Innitial Quantity</p>
                    <input
                        type="text"
                        value={initialQuantity}
                        onChange={(e) => setInitialQty(Number(e.target.value))}
                    />
                </div>
                <div>
                    <p>Remaining Quanity</p>
                    <input
                        type="text"
                        value={remainingQuantity}
                        onChange={(e) => setRemainingQty(Number(e.target.value))}
                    />
                </div>
                <div>
                    <p>Condition Treated</p>
                    <input
                        type="text"
                        value={conditionTreated}
                        onChange={(e) => setConditionTreated(e.target.value)}
                    />
                </div>

                <button onClick={handleCreateMedicine}>
                    Submit
                </button>
            </div>
        </div>
    )
}