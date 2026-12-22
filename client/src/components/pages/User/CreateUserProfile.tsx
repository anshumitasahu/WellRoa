import { useMutation } from "@tanstack/react-query";
import { useState } from "react"
import type { HealthProfileQuery, HealthProfileType } from "../../../types/types";
import { API_ROUTES } from "../../../lib/api";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function CreateUserProfile() {
  const [name, setName] = useState("Me");
  const [dateOfBirth, setDateOfBirth] = useState("");
  const [gender, setGender] = useState("");
  const [type, setType] = useState<HealthProfileType>();
  const [bloodGroup, setBloodGroup] = useState("");
  const [ongoingHealthIssue, setOngoingHealthIssue] = useState("");
  const [medicalHistory, setMedicalHistory] = useState("");
  const [symptoms, setSymptoms] = useState("");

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
    <div className="p-10 bg-green-500/10 w-screen h-screen">
      <div className="p-8 bg-white h-full rounded-2xl shadow-2xl">
        <div className="mb-8 pb-2 w-full">
          <h1 className="text-2xl">
            Let's start with you.
          </h1>
          <h2 className="text-xl">
            Create your profile to get started.
          </h2>
        </div>
        <div className="w-full max-w-2xs mx-auto mb-10">
          <div className="flex items-center justify-between px-10">
            <div className="w-4 h-4 rounded-full bg-[#32cd32] z-10" />
            <div className="flex-1 h-0.5 bg-neutral-300 relative">
              <div
                className={`h-full bg-[#32cd32] transition-all duration-500 ease-in-out ${isNext ? "w-full" : "w-0"
                  }`}
              />
            </div>
            <div
              className={`w-4 h-4 rounded-full z-10 transition-colors duration-300 ${isNext ? "bg-[#32cd32] delay-300" : "bg-neutral-300"
                }`}
            />
          </div>
        </div>

        <div className="mx-15">
          <div
            style={{
              display: isNext ? "none" : "block"
            }}
          >
            <div className="px-10 pt-4">
              <h1 className="mb-2">Requried Details</h1>
              <div className="mb-2">
                <p className="text-sm text-neutral-700 mb-1"> Date Of Birth</p>
                <input
                  type="date"
                  className="outline-0 border border-neutral-700/60 focus:border-neutral-700 rounded-md px-3 py-1.5 text-sm w-60"
                  value={dateOfBirth}
                  onChange={(e) => setDateOfBirth(e.target.value)}
                />
              </div>
              <div className="mb-2">
                <p className="text-sm text-neutral-700 mb-1">Gender</p>
                <div className="flex gap-4">
                  <button
                    className="flex gap-2 bg-green-700 text-white px-2 py-0.5 rounded-lg items-center"
                    value={gender}
                    onClick={() => setGender("Male")}
                  >
                    <p className="text-xl">♂</p>
                    <p>Male</p>
                  </button>
                  <button
                    className="flex gap-2 bg-green-700 text-white px-2 py-0.5 rounded-lg items-center"
                    value={gender}
                    onClick={() => setGender("Female")}
                  >
                    <p className="text-xl">♀</p>
                    <p>Female</p>
                  </button>
                  <button
                    className="flex gap-2 bg-green-700 text-white px-2 py-0.5 rounded-lg items-center"
                    value={gender}
                    onClick={() => setGender("Others")}
                  >
                    <p className="text-xl"> ⚧</p>
                    <p>Others</p>
                  </button>
                </div>
              </div>
              <div className="mb-2">
                <p className="text-sm text-neutral-700 mb-1"> Account Type</p>
                <select
                  className="border border-neutral-700/60 focus:border-neutral-700 rounded-md px-3 py-1.5 w-60 text-smz"
                  name="type"
                  id="type"
                  value={type}
                  onChange={(e) => setType(e.target.value as HealthProfileType)}
                >
                  <option value={type}>Human</option>
                </select>
              </div>
              <div>
                <p className="text-sm text-neutral-700 mb-1">
                  Blood Group
                </p>
                <input
                  type="text"
                  value={bloodGroup}
                  onChange={(e) => setBloodGroup(e.target.value)}
                  className="outline-0 border border-neutral-700/60 focus:border-neutral-700 rounded-md px-3 py-1.5"
                />
              </div>
            </div>
            <div className="my-6 flex justify-end pr-6"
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
            <div>
              <div className="px-10 pt-4">
                <div>
                  <p className="text-sm text-neutral-700 mb-1">
                    Active Health Concerns
                  </p>
                  <textarea
                    value={ongoingHealthIssue}
                    onChange={(e) => setOngoingHealthIssue(e.target.value)}
                    className="outline-0 border border-neutral-700/60 focus:border-neutral-700 rounded-md px-3 py-1.5 min-h-15 max-h-35 w-150"
                  />
                </div>
                <div>
                  <p className="text-sm text-neutral-700 mb-1">
                    Past Medical History
                  </p>
                  <textarea
                    value={medicalHistory}
                    onChange={(e) => setMedicalHistory(e.target.value)}
                    className="outline-0 border border-neutral-700/60 focus:border-neutral-700 rounded-md px-3 py-1.5 min-h-15 max-h-35 w-150"
                  />
                </div>
                <div>
                  <p className="text-sm text-neutral-700 mb-1">
                    Current Symptoms
                  </p>
                  <textarea
                    className="outline-0 border border-neutral-700/60 focus:border-neutral-700 rounded-md px-3 py-1.5 min-h-15 max-h-35 w-150"
                    value={symptoms}
                    onChange={(e) => setSymptoms(e.target.value)}
                  />
                </div>
              </div>
              <div className="my-6 border-t border-neutral-300 flex justify-end gap-3 pr-6">
                <button
                  onClick={() => setIsNext(false)}
                  className="px-4 py-2 bg-neutral-200 mt-4 rounded-md cursor-pointer text-black text-shadow-sm text-shadow-white font-bold shadow-sm hover:translate-y-0.5 transition-all duration-500 ease-in-out hover:bg-neutral-300"
                >
                  Prev
                </button>
                <button
                  className="px-4 py-2 bg-[#9BE5AA] mt-4 rounded-md cursor-pointer text-black text-shadow-sm text-shadow-white font-bold shadow-sm hover:translate-y-0.5 transition-all duration-500 ease-in-out hover:bg-[#32cd32]/60"
                  onClick={handleCreateHealthProfile}
                >
                  Save My Profile
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}