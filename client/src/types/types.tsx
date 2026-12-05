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
    name: string
    email: string
    password: string
}

export interface UserQueryResponse extends Response {
    data: User[]
}