import { useQuery } from "@tanstack/react-query"
import axios from "axios"
import type { OngoingMedicineQueryResponse, } from "../../types/types"
import { API_ROUTES } from "../../lib/api"
import { X } from "lucide-react";

interface InfoModal {
  medId: string;
}

interface CloseModal {
  onClose: () => void
}

type InfoOngoingMedsProps = InfoModal & CloseModal;

export const useGetOngoingMedicinesQuery = ({ medId }: InfoModal) => {
  return useQuery({
    queryKey: ["get-ongoingMeds", medId],
    queryFn: async () => {
      if (!medId) return;
      const res = await axios.get<OngoingMedicineQueryResponse>(API_ROUTES.ONGOINGMEDICINE.GET(medId), {
        withCredentials: true
      });
      return res.data
    },
    enabled: !!medId
  })
}
export default function InfoOngoingMeds({ medId, onClose }: InfoOngoingMedsProps) {

  const { data, isLoading, isError } = useGetOngoingMedicinesQuery({ medId });

  const meds = data?.data ?? null

  if (isLoading) {
    return <p>Loading...</p>
  }

  if (isError) {
    return <p>Error loading Meds </p>
  }


  return (
    <div className="bg-white p-2 rounded-2xl border border-white shadow-lg shadow-white/50 w-200">
      <div className="flex items-center gap-10 border-b border-neutral-300 p-4">
        <button
          onClick={onClose}
        >
          <X size={16} />
        </button>
        <div>
          <h1 className="font-bold text-xl">
            Medication details
          </h1>
          <h2 className="text-sm">
            Details for this medication
          </h2>
        </div>
      </div>
      <div className="p-6 mt-1">
        <div>
          <p className="text-sm text-neutral-500">
            Medication
          </p>
          <p className="text-lg">
            {meds?.medicine.name}
            <br />
            <span className="text-md text-neutral-700">
              {meds?.medicine.genericName}
            </span>
          </p>
        </div>
        <div className="grid grid-cols-2 gap-4 mt-4">
          <div className="bg-[#7bd38c]/10 p-4 rounded-lg shadow-sm">
            <p className="text-sm text-neutral-500">
              How Often
            </p>
            <p className="text-lg">
              {meds?.frequency}
            </p>
          </div>
          <div className="bg-[#7bd38c]/10 p-4 rounded-lg shadow-sm">
            <p className="text-sm text-neutral-500">
              How Much
            </p>
            <p className="text-lg">
              {meds?.dosage}
            </p>
          </div>
        </div>
        <div className="mt-2">
          <p className="text-sm text-neutral-500">
            Started
          </p>
          {meds?.startedAt ? (
            <p className="text-lg">
              {new Date(meds.startedAt).toLocaleString("en-IN", {
                day: "2-digit",
                month: "long",
                year: "numeric"
              })}
            </p>
          ) :
            (
              <div>
                <p className="text-lg text-red-500">
                  Started on not stated
                </p>
              </div>
            )}
        </div>
        <div>
          <p>
            {meds?.discontinuedAt && (
              <div>
                <p className="text-sm text-neutral-500">
                  Discontinued From
                </p>
                <p className="text-lg">
                  {new Date(meds.discontinuedAt).toLocaleString("en-IN", {
                    day: "2-digit",
                    month: "long",
                    year: "numeric"
                  })}
                </p>
              </div>
            )}
          </p>
        </div>
        {meds?.medicine.usage.length !== 0 && (
          <div>
            <p className="text-sm text-neutral-500">
              Condition / Use
            </p>
            <p className="text-lg">
              {meds?.medicine.usage}
            </p>
          </div>
        )}
      </div>
    </div>
  )
}