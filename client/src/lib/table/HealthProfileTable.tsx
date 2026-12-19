import type { ColumnDef } from "@tanstack/react-table";
import type { HealthProfile } from "../../types/types";

export const calculateAge = (dateOfBirth?: string | Date | null) => {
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