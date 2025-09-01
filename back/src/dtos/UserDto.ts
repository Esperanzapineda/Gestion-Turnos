import { Appointment } from "../entities/Appointment";

export interface USerResponseDTO {
    id: number,
    name: string,
    email: string,
    birthdate: Date,
    nDni: number,
    appointments: Appointment[]
}

export interface UserRegisterDTO{
    name: string,
    email: string,
    birthdate: Date,
    nDni: number,
    username: string,
    password: string,
}