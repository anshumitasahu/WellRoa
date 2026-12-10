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
    dateOfBirth: Date;
    type: HealthProfileType;
    ongoingHealthIssue: string | null;
    medicalHistory: string | null;
}

export interface HealthProfileQueryResponse extends Response {
    data: HealthProfile[]
}