export interface Response {
    success: boolean,
    message: string
}

export interface BaseEntity {
    id: string
    createdAt: Date
    updatedAt: Date
    creratedBy: string
    updatedBy: string
    isActive: boolean
}

export interface UserQuery {
    name: string
    email: string
    password: string
}

export interface UserLogin {
    email: string
    password: string
}

export interface User extends BaseEntity {
    id: string;
    name: string;
    email: string;
}

export interface UserQueryResponse extends Response {
    data: User
}

export type HealthProfileType = "HUMAN" | "PET"

export interface HealthProfile {
    name: string;
    id: string;
    userId: string;
    dateOfBirth: string;
    type: HealthProfileType;
    ongoingHealthIssue: string | null;
    medicalHistory: string | null;
    ongoingMedicines: {
        id: string,
        medicine: {
            name: string;
            id: string;
        };
    }[]
}

export interface HealthProfileQuery {
    name: string;
    dateOfBirth: string;
    gender: string;
    bloodGroup: string | null;
    type: HealthProfileType;
    ongoingHealthIssue: string | null;
    medicalHistory: string | null;
    symptoms: string | null;
}

export interface HealthProfileQueryResponse {
    data: {
        id: string;
        name: string;
        dateOfBirth: Date;
        type: HealthProfileType;
        ongoingHealthIssue: string | null;
        medicalHistory: string | null;
        userId: string;
        ongoingMedicines: {
            medicine: {
                name: string;
            };
        }[]
    }[]
}

export interface HealthProfileByIdQueryResponse extends Response {
    data: HealthProfile
}

export type MedicineUnit = "TABLETS" | "ML" | "PACKETS" |
    "BOTTLES"

export interface Medicines {
    id: string;
    name: string;
    genericName: string;
    dateOfManufacture: Date;
    dateOfExpiry: Date;
    usage: string;
    quantityType: MedicineUnit;
    initialQuantity: number;
    remainingQuantity: number;
    conditionTreated: string | null;
    createdAt: Date;
    createdBy: string;
    updatedAt: Date;
    updatedBy: string;
    isActive: boolean;
    userId: string;
}

export interface MedicineQuery {
    name: string;
    genericName: string;
    dateOfManufacture: string;
    dateOfExpiry: string;
    usage: string;
    quantityType: MedicineUnit;
    initialQuantity: number;
    remainingQuantity: number;
    conditionTreated: string | null;
}

export interface MedicineQueryResponse extends Response {
    data: Medicines[],
    count: number
}

export interface OngoingMedicines {
    id: string;
    startedAt: Date;
    takingMedicine: boolean;
    discontinuedAt: Date | null;
    dosage: string;
    frequency: string;
    endDate: Date | null;
    medicineId: string;
    healthProfileId: string | null;
}

interface OngoingMedicineWithDetails {
    id: string;
    startedAt: Date;
    takingMedicine: boolean;
    discontinuedAt: Date | null;
    dosage: string;
    frequency: string;
    endDate: Date | null;
    medicineId: string;
    healthProfileId: string | null;
    medicine: Medicines
}

export interface OngoingMedicineQueryResponse extends Response {
    data: OngoingMedicineWithDetails | null;
}

export interface MedicineUpdateQuery {
    remainingQuantity: number,
    initialQuantity: number
}

export interface Vaccine {
    id: string;
    name: string;
    takingFor: string;
    createdAt: Date;
    createdBy: string;
    updatedAt: Date;
    updatedBy: string;
    isActive: boolean;
    userId: string;
    healthProfileId: string;
    healthProfile: HealthProfile;
    vaccineDoses: VaccinesDose[];
}

export interface VaccineById {
    id: string;
    name: string;
    takingFor: string;
    createdAt: Date;
    createdBy: string;
    updatedAt: Date;
    updatedBy: string;
    isActive: boolean;
    userId: string;
    healthProfileId: string;
    vaccineDoses: VaccinesDose[];
}

export interface VaccineQueryResponse extends Response {
    data: Vaccine[];
}

export interface VaccineQueryForIdResponse extends Response {
    data: VaccineById[];
}

export interface VaccinesDose {
    id: string;
    createdAt: Date;
    createdBy: string;
    updatedAt: Date;
    updatedBy: string;
    isActive: boolean;
    doseNumber: number;
    scheduledDate: Date;
    takenAt: Date | null;
    notes: string | null;
    vaccineId: string;
    vaccine: Vaccine;
}