import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import type { UserLogin } from "../../types/types";
import axios from "axios";
import { API_ROUTES } from "../../lib/api";
import { useNavigate } from "react-router-dom";
import { Eye, EyeClosed, Lock, Mail } from "lucide-react";

export default function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const [isVisiblePassword, setIsVisiblePassword] = useState(false);

    const queryClient = useQueryClient();

    const navigate = useNavigate()

    const loginUser = useMutation({
        mutationFn: async (data: UserLogin) => {
            const res = await axios.post<Response>(API_ROUTES.USERLOGINROUTES.POST, data, {
                withCredentials: true
            })

            return res.data
        },
        onSuccess: () => {
            alert("Login Successfull");

            queryClient.invalidateQueries({
                queryKey: ["me"]
            })

            setEmail("");
            setPassword("");
            navigate("/me")
        }
    })

    const { mutate, isSuccess } = loginUser;

    useEffect(() => {
        if (isSuccess) {
            navigate('/me')
        }
    }, [isSuccess])

    const handleLoginUser = () => {
        mutate({
            email,
            password
        })
    }

    return (
        <div className="grid grid-cols-2">
            <div className="px-30 py-15">
                <div className="flex gap-3 items-center">
                    <div className="px-2 py-1 rounded-lg bg-green-700 text-white font-extrabold">W</div>
                    <div>
                        WellRoa
                    </div>
                </div>
                <div className="mt-20">
                    <div className="text-4xl">
                        Welcome Back!
                    </div>
                    <p>
                        Sign in to access your health records securely
                    </p>
                </div>
                <div className="mt-10 flex flex-col gap-5">
                    <div className="flex flex-col gap-3">
                        <p className="text-sm">Email</p>
                        <div className="flex items-center gap-3 border border-neutral-200 focus-within:ring-2 focus-within:ring-green-700 focus-within:border-transparent rounded-lg px-4 py-2">
                            <Mail className="text-neutral-400" />
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full outline-none bg-transparent"
                                placeholder="Enter your email"
                            />
                        </div>
                    </div>
                    <div className="flex flex-col gap-3">
                        <p className="text-sm">Password</p>
                        <div className="flex items-center gap-3 border border-neutral-200 focus-within:ring-2 focus-within:ring-green-700 focus-within:border-transparent rounded-lg px-4 py-2">
                            <Lock className="text-neutral-400" />
                            <input
                                type={isVisiblePassword ? "text" : "password"}
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full outline-none bg-transparent"
                                placeholder="Enter your password"
                            />
                            {isVisiblePassword ? <Eye
                                onClick={() => setIsVisiblePassword(false)} /> : <EyeClosed
                                onClick={() => setIsVisiblePassword(true)}
                            />}
                        </div>
                    </div>
                </div>
                <div className="mt-10 w-full">
                    <button
                        onClick={handleLoginUser}
                        className="bg-green-700 px-4 py-2 rounded-lg w-full text-white font-bold"
                    >
                        Login
                    </button>
                </div>
                <div className="mt-10 text-center">
                    <h3>
                        Dont have an account? <button
                            onClick={() => navigate("/")}
                        >
                            Create One
                        </button>
                    </h3>
                </div>
            </div>
            <div className="h-screen bg-green-800">

            </div>
        </div>
    )
}