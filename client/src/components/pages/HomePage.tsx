import { Bell, Plus, User } from "lucide-react"
import { useGetUsersQuery } from "../../utils/GetUsers";
import { useGetHealthProfile } from "../../utils/GetHealthProfile";

export default function HomePage() {
    const { data: userResponse } = useGetUsersQuery();
    const { data: healthProfileResponse } = useGetHealthProfile()

    const calculateAge = (dateOfBirth?: string | Date | null) => {
        if (!dateOfBirth) {
            return null
        }

        const dob = new Date(dateOfBirth);
        const today = new Date();

        let age = today.getFullYear() - dob.getFullYear();
        const monthDiff = today.getMonth() - dob.getMonth();

        if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < dob.getDate())) {
            age--;
        }

        return `${age} years`;
    }
    return (
        <div className="p-4">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-4xl">
                        Welcome
                    </h1>
                    <h2>
                        {userResponse?.data.name}
                    </h2>
                </div>
                <div className="flex gap-2">
                    <User />
                    <Bell />
                </div>
            </div>
            <div>
                <div className="flex gap-3 w-full items-center justify-between mt-4">
                    {healthProfileResponse?.data?.slice(0, 4).map(u => {
                        return (
                            <div
                                key={u.id}
                                className="flex gap-2 items-center p-2 border rounded-md w-full h-full"
                            >
                                <div className="bg-amber-500 rounded-md w-10 h-10" />
                                <div>
                                    <p>{u.name}</p>
                                    <p>{u.type}</p>
                                    <p>{calculateAge(u.dateOfBirth)}</p>
                                </div>
                            </div>
                        )
                    })}
                    <div className="border rounded-md p-3">
                        <Plus />
                    </div>
                </div>
                <div className="flex gap-3 mt-3">
                    <div className="border rounded-md p-2">
                        <p>Medicines</p>
                        <p>300</p>
                    </div>
                    <div className="border rounded-md p-2">
                        <p>
                            Vaccines
                        </p>
                        <p>2/30</p>
                    </div>
                </div>
            </div>
        </div>
    )
}