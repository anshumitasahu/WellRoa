import { useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import { Eye, EyeClosed, Lock, Mail, User } from "lucide-react";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { API_ROUTES } from "../../lib/api";

interface UserQuery {
    name: string;
    email: string;
    password: string;
}

export default function Register() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const [isVisiblePassword, setIsVisiblePassword] = useState(false);

    const queryClient = useQueryClient();

    const navigate = useNavigate()

    const registerUser = useMutation({
        mutationFn: async (data: UserQuery) => {
            const res = await axios.post<Response>(API_ROUTES.USER.REGISTER, data, {
                withCredentials: true
            })
            return res.data
        },
        onSuccess: () => {
            alert("User Successfully Registered");

            queryClient.invalidateQueries({
                queryKey: ["me"]
            })

            setName("");
            setEmail("");
            setPassword("");
            navigate("/createProfile")
        }
    })

    const { isSuccess, mutate } = registerUser;

    useEffect(() => {
        if (isSuccess) {
            navigate('/createProfile')
        }
    }, [isSuccess])

    const handleRegiserUser = () => {
        mutate({
            name,
            email,
            password
        })
    }

    return (
        <div className="grid grid-cols-2">
            <div className="h-screen bg-green-700" />
            <div className="px-30 py-15">
                <div className="flex gap-3 items-center">
                    <div className="px-2 py-1 rounded-lg bg-green-700 text-white font-extrabold">W</div>
                    <div>
                        WellRoa
                    </div>
                </div>
                <div className="mt-20">
                    <div className="text-4xl">
                        Get Started!
                    </div>
                    <p>
                        Set up secure access to your health records in minute
                    </p>
                </div>
                <div className="mt-10 flex flex-col gap-5">
                    <div className="flex flex-col gap-3">
                        <p className="text-sm">Name</p>
                        <div className="flex items-center gap-3 border border-neutral-200 focus-within:ring-2 focus-within:ring-green-700 focus-within:border-transparent rounded-lg px-4 py-2">
                            <User className="text-neutral-400" size={20} />
                            <input
                                type="text"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                className="w-full outline-none bg-transparent"
                                placeholder="Enter your UserName"
                            />
                        </div>
                    </div>
                    <div className="flex flex-col gap-3">
                        <p className="text-sm">Email</p>
                        <div className="flex items-center gap-3 border border-neutral-200 focus-within:ring-2 focus-within:ring-green-700 focus-within:border-transparent rounded-lg px-4 py-2">
                            <Mail className="text-neutral-400" size={20} />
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
                            <Lock className="text-neutral-400" size={20} />
                            <input
                                type={isVisiblePassword ? "text" : "password"}
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full outline-none bg-transparent"
                                placeholder="Enter your password"
                            />
                            {isVisiblePassword ? <Eye
                                size={20}
                                onClick={() => setIsVisiblePassword(false)} /> : <EyeClosed
                                size={20}
                                onClick={() => setIsVisiblePassword(true)}
                            />}
                        </div>
                    </div>
                    <div className="space-y-2.5 text-sm text-neutral-600">
                        <label className="flex items-start gap-2.5 cursor-pointer select-none">
                            <input
                                type="checkbox"
                                required
                                className="mt-0.5 accent-emerald-600 rounded cursor-pointer"
                            />
                            <span>
                                I agree to the{" "}
                                <a href="/terms" className="text-emerald-700 underline hover:text-emerald-800">
                                    Terms & Conditions
                                </a>{" "}
                                and{" "}
                                <a href="/privacy" className="text-emerald-700 underline hover:text-emerald-800">
                                    Privacy Policy
                                </a>
                                .
                            </span>
                        </label>

                        <label className="flex items-start gap-2.5 cursor-pointer select-none">
                            <input
                                type="checkbox"
                                required
                                className="mt-0.5 accent-emerald-600 rounded cursor-pointer"
                            />
                            <span>I confirm that I am 18 years of age or older.</span>
                        </label>
                    </div>
                </div>
                <div className="mt-10 w-full">
                    <button
                        onClick={handleRegiserUser}
                        className="bg-green-700 px-4 py-2 rounded-lg w-full text-white font-bold"
                    >
                        Sign Up
                    </button>
                </div>
                <div className="mt-10 text-center">
                    <h3>
                        Already have an account? <button
                            onClick={() => navigate("/login")}
                        >
                            SignIn Now
                        </button>
                    </h3>
                </div>
            </div>
        </div>
    )
}