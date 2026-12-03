export interface Response {
    success: boolean,
    message: string
}

export interface baseEntity {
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

export interface User {
    name: string
    email: string
    password: string
}