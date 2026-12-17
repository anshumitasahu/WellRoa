import { useMutation } from "@tanstack/react-query";
import { useState } from "react";
import type { UserLogin } from "../../types/types";
import axios from "axios";
import { API_ROUTES } from "../../lib/api";
import { useNavigate } from "react-router-dom";

export default function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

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
            setEmail("");
            setPassword("");
            navigate("/home")
        }
    })

    const handleLoginUser = () => {
        loginUser.mutate({
            email,
            password
        })
    }

    return (
        <div>
            <div>
                <p>Email</p>
                <input
                    type="text"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />
            </div>
            <div>
                <p>Passwoord</p>
                <input
                    type="text"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />
            </div>
            <button
                onClick={handleLoginUser}
                className="bg-pink-200"
            >
                Login
            </button>
        </div>
    )
}