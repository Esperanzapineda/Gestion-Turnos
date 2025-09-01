import { FindManyOptions } from "typeorm";
import { appointmentRepository } from "../config/data-source";
import { ICreateAppointmentDTO } from "../dtos/AppointmentDto";
import { Appointment } from "../entities/Appointment";
import IAppointment, { AppointmentStatus } from "../interfaces/IAppointment";
import { getUserByIdService } from "./userService";


export const getAllAppointmentService = async (userId: number | null = null): Promise<Appointment[]> => {
    const options: FindManyOptions<Appointment> = {};
    if(userId){
        options.where = {
            user:{
                id: userId,
            },
        };
    }

    const appointments: Appointment[] = await appointmentRepository.find(options);
    if(!appointments.length){
        throw new Error("Appointments Not Found")
    }
    return appointments;
};


export const getAppointmentByIdService = async (id: number): Promise<Appointment> => {
    const foundAppointment: Appointment | null = await appointmentRepository.findOne({
        where: {
            id,
        },
    });
    if(! foundAppointment) throw new Error("Appontment Not Found");
    return foundAppointment;
}


export const createAppointmentService = async (appointmentDTO: ICreateAppointmentDTO): Promise<Appointment> => {
    const foundUser = await getUserByIdService(appointmentDTO.userId);
    const newAppointment : IAppointment =  appointmentRepository.create({

        date: appointmentDTO.date,
        status: AppointmentStatus.ACTIVE,
        time: appointmentDTO.time,
        user:foundUser
    })
        
    const results: Appointment = await appointmentRepository.save(newAppointment)
    return results;
}

export const cancelAppointmentService = async (id: number):Promise<number> => {
    const foundAppointment = await getAppointmentByIdService(id);

    if(foundAppointment.status == AppointmentStatus.CANCELLED) throw new Error("El turno ya estaba cancelado");

    foundAppointment.status = AppointmentStatus.CANCELLED;

    const results = await appointmentRepository.save(foundAppointment);

    return results.id;
}