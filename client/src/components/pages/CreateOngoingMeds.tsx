import { useMutation } from "@tanstack/react-query";
import { X } from "lucide-react"
import { useState } from "react"
import { API_ROUTES } from "../../lib/api";
import axios from "axios";
import { useGetMedicinesQuery } from "../../utils/GetMedicines";

interface FormTypes {
  onClose: () => void
  profileId: string;
}

export interface OngoingMedicines {
  startedAt: String;
  takingMedicine: boolean;
  discontinuedAt: String | null;
  dosage: string;
  frequency: string;
  endDate: string | null;
  medicineId: string;
  healthProfileId: string | null;
  medicine: {
    name: string;
  }
}

export default function CreateOngoingMeds({ onClose, profileId }: FormTypes) {
  const [medicineId, setMedicineId] = useState('');
  const [startedAt, setStartedAt] = useState('');
  const [dosage, setDosage] = useState("");
  const [frequency, setFrequency] = useState("");
  const [takingMedicine, setTakingMedicine] = useState<boolean>(true);
  const [discontinuedAt, setDiscontinuedAt] = useState('');
  const [endDate, setendDate] = useState('');
  const [name, setName] = useState('')

  const createMeds = useMutation({
    mutationFn: async (data: OngoingMedicines) => {
      if (!profileId) return;
      const res = await axios.post<Response>(API_ROUTES.ONGOINGMEDICINE.POST(profileId), data, {
        withCredentials: true
      });
      return res.data;
    },
    onSuccess: () => {
      alert("Created ONgoing meds");
    }
  })

  const handleCreateMeds = () => {
    createMeds.mutate({
      startedAt,
      takingMedicine,
      discontinuedAt,
      dosage,
      frequency,
      endDate,
      medicineId,
      healthProfileId: profileId ?? null,
      medicine: {
        name
      }
    })
  }

  const { data } = useGetMedicinesQuery();
  const medicine = data?.data

  return (
    <div className="bg-white p-2 rounded-2xl border border-white shadow-lg shadow-white/50 w-200">
      <div className="flex items-center gap-10 border-b border-neutral-300 p-4">
        <button>
          <X
            onClick={onClose}
          />
        </button>
        <h1>
          Create Ongoing Meds
        </h1>
      </div>
      <div className="p-6 mt-1">
        <div>
          Select Medicine
          <select
            name="med" id="med"
            value={medicineId}
            onChange={(e) => setMedicineId(e.target.value)}
          >
            <option value="">
              Select
            </option>
            {medicine?.map((med) => (
              <option value={med.id}>
                {med.name}
              </option>
            ))}
          </select>
        </div>
        <div>
          Starting Date:
          <input
            type="date"
            value={startedAt}
            onChange={(e) => setStartedAt(e.target.value)}
          />
        </div>
        <div>
          Dosage
          <input
            type="text"
            value={dosage}
            onChange={(e) => setDosage(e.target.value)}
            placeholder="e.g: 5 drops"
          />
        </div>
        <div>
          Frequency
          <input
            type="text"
            value={frequency}
            onChange={(e) => setFrequency(e.target.value)}
            placeholder="e.g: twice daily"
          />
        </div>
        <div>
          takingMedicine
          <select
            name="" id=""
            value={String(takingMedicine)}
            onChange={(e) => setTakingMedicine(e.target.value === "true")}
          >
            <option value="true">true</option>
            <option value="false">false</option>
          </select>
        </div>
        <div>
          Discontinued At
          <input
            type="date"
            value={discontinuedAt}
            onChange={(e) => setDiscontinuedAt(e.target.value)}
          />
        </div>
        <div>
          endDate
          <input
            type="date"
            value={endDate}
            onChange={(e) => setendDate(e.target.value)}
          />
        </div>
        <div>
          <button
            onClick={handleCreateMeds}
          >
            Add
          </button>
        </div>
      </div>
    </div>
  )
}