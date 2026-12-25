import { ArrowLeft, EllipsisVertical } from "lucide-react";
import { useGetUsersQuery } from "../../../utils/GetUsers";
import { useNavigate } from "react-router-dom";
import { useGetHealthProfile } from "../../../utils/GetHealthProfile";
import { useEffect, useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import { API_ROUTES } from "../../../lib/api";
import type { UserQuery } from "../../../types/types";

export default function Profile() {
    const [isOpen, setIsOpen] = useState(false);
    const [isEditing, setIsEditing] = useState(false);

    const { data, isLoading, isError } = useGetUsersQuery();
    const { data: healthProfileResponse } = useGetHealthProfile();

    const user = data?.data ?? null;
    const healthProfile = healthProfileResponse?.data

    const [name, setName] = useState(user?.name ?? "");
    const [email, setEmail] = useState(user?.email ?? "");
    const [password, setPassword] = useState("")

    const navigate = useNavigate();

    const queryClient = useQueryClient();

    const updateUserDetails = useMutation({
        mutationFn: async (data: UserQuery) => {
            const res = await axios.patch<Response>(API_ROUTES.USER.UPDATE, data, {
                withCredentials: true
            });
            return res.data;
        },
        onSuccess: () => {
            alert("User Details Updated Successfully");

            queryClient.invalidateQueries({
                queryKey: ["get-users"]
            });

            setIsEditing(false);
        }
    })

    const handleUserUpdate = () => {
        updateUserDetails.mutate({
            name,
            email,
            password
        })
    }

    const logoutUser = useMutation({
        mutationFn: async () => {
            const res = await axios.post<Response>(API_ROUTES.USER.LOGOUT, {}, {
                withCredentials: true
            });
            return res.data
        },
        onSuccess: () => {
            alert("user logged out suuccessfully")

            queryClient.invalidateQueries({
                queryKey: ["me"]
            })

            navigate("/login");
        }
    })

    const profileRes = useGetHealthProfile()

    const profile = profileRes.data?.data ?? []


    const { mutate, isSuccess } = logoutUser;

    useEffect(() => {
        if (isSuccess) {
            navigate('/login')
        }
    }, [isSuccess])

    const handleUserLogout = () => {
        mutate()
    }

    if (isLoading) {
        <p>Loading..</p>
    }

    if (isError) {
        <p>Error Fecthing Profile</p>
    }

    return (
        <div
            className="relative bg-[url('./bg.png')] bg-cover w-screen bg-fixed h-screen overflow-hidden p-4"
        >
            <ArrowLeft onClick={() => navigate(-1)} />
            <div className="flex items-center p-4 pb-5 justify-between relative w-full">
                <div className="w-full">
                    <img src="/Avatar1.jpeg" alt="" className="border-3 border-white shadow-black shadow-md rounded-full absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1 z-1 w-50" />
                </div>
            </div>
            <div
                className="bg-white h-full rounded-2xl m-4 pt-25 mt-20 p-10 relative"
            >
                <EllipsisVertical
                    className="absolute top-10 right-10"
                    onClick={() => setIsOpen(true)}
                />
                {isOpen && (
                    <div className="absolute right-10 top-20 bg-white shadow-md flex flex-col gap-2 p-2 border border-neutral-200 rounded-xl">
                        <div className="border-b border-neutral-200 pb-2">
                            Change Password
                        </div>
                        <div
                            className="border-b border-neutral-200 pb-2"
                            onClick={() => {
                                setIsOpen(false)
                                setIsEditing(true)
                            }}
                        >
                            Edit Profile
                        </div>
                        <div
                            onClick={() => {
                                handleUserLogout()
                                setIsOpen(false)
                            }}>
                            Log Out
                        </div>
                    </div>
                )}
                <div className="text-4xl italic text-green-700 font-semibold pb-8 border-b border-neutral-200">
                    Hey {user?.name.split(" ")[0]}!
                </div>
                <div className="mt-10 flex gap-10">
                    <div className="bg-green-400/10 p-6 rounded-xl shadow-md">
                        <div className="border-b border-neutral-400 text-lg font-semibold mb-3">
                            Members associated ({healthProfile?.length})
                        </div>
                        <ul className="mt-2 text-sm">
                            {healthProfile?.map((memb) => (
                                <li className="list-none">
                                    {memb.name}
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div className="bg-green-400/10 p-10 rounded-xl shadow-md w-full ">
                        <div className="grid grid-cols-2 gap-6">
                            {isEditing ? (
                                <div className="bg-white px-4 py-2 rounded-xl shadow-xs">
                                    <p className="font-semibold">Name:</p>
                                    <input
                                        className="text-lg"
                                        value={name}
                                        onChange={(e) => setName(e.target.value)}
                                    />
                                </div>
                            ) : (
                                <div className="bg-white px-4 py-2 rounded-xl shadow-xs">
                                    <p className="font-semibold">Name:</p>
                                    <p className="text-lg">{user?.name}</p>
                                </div>
                            )}
                            {
                                isEditing ? (
                                    <div className="bg-white px-4 py-2 rounded-xl shadow-xs ">
                                        <p className="font-semibold">E-Mail:</p>
                                        <input
                                            className="text-lg"
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                        />
                                    </div>
                                ) : (
                                    <div className="bg-white px-4 py-2 rounded-xl shadow-xs ">
                                        <p className="font-semibold">E-Mail:</p>
                                        <p className="text-lg">{user?.email}</p>
                                    </div>
                                )
                            }
                            <div className="bg-white px-4 py-2 rounded-xl shadow-xs">
                                <p className="font-semibold">Gender:</p>
                                <p className="text-lg">Male</p>
                            </div>
                            <div className="bg-white px-4 py-2 rounded-xl shadow-xs">
                                <p className="font-semibold">Date Of Birth:</p>
                                <p className="text-lg">28 Oct 1999</p>

                            </div>
                        </div>
                        {isEditing && (
                            <div className="mt-6 flex justify-end gap-6 w-full">
                                <button
                                    className="bg-red-600 px-2 py-1 rounded-lg font-bold text-white"
                                    onClick={() => setIsEditing(false)}
                                >
                                    Cancel
                                </button>
                                <button
                                    className="bg-green-600 px-2 py-1 rounded-lg font-bold text-white"
                                    onClick={handleUserUpdate}
                                >
                                    Save
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </div >
        </div >
    )
}