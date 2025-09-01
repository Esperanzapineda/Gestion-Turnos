import { AppDataSource, userRepository } from "../config/data-source";
import { UserRegisterDTO, USerResponseDTO } from "../dtos/UserDto";
import { Credential } from "../entities/Credential";
import { User } from "../entities/User";
import { createcredential, validateCredential } from "./credentialService";


export const getAlllUsersService = async (): Promise<USerResponseDTO[]> => {
    const users: User[] = await userRepository.find();
    return users.map((user) => ({
        id: user.id,
        name: user.name,
        birthdate: user.birthdate,
        email: user.email,
        nDni: user.nDni,
        appointments: user.appointments,
    }));
};

export const getUserByIdService = async (id: number): Promise<USerResponseDTO> => {
    const foundUser: User | null = await userRepository.findOne({
        where: {
            id,
        },
        relations: {
            appointments: true,
        }
    });

    if (!foundUser) throw new Error("User Not Found");
    return {
        id: foundUser.id,
        name: foundUser.name,
        birthdate: foundUser.birthdate,
        email: foundUser.email,
        nDni: foundUser.nDni,
        appointments: foundUser.appointments
    };
};

export const createUserService = async (userDto: UserRegisterDTO): Promise<USerResponseDTO> => {
    const resultUser: User = await AppDataSource.transaction(async (entityManager) =>{
        const newCredential: Credential =  await createcredential(entityManager, userDto.username, userDto.password);

        const newUser: User = entityManager.create(User, {
            name: userDto.name,
            email: userDto.email,
            birthdate: userDto.birthdate,
            nDni: userDto.nDni,
            credentials: newCredential,
        });

        const results = await entityManager.save(User, newUser);
        return results;
    });
    return{
        id: resultUser.id,
        name: resultUser.name,
        birthdate: resultUser.birthdate,
        email: resultUser.email,
        nDni: resultUser.nDni,
        appointments: resultUser.appointments
    };
};

export const loginUserService = async (username: string, password: string) => {
    const credentialId: number = await validateCredential(username, password);

    const foundUser: User | null = await userRepository.findOne({
        where: {
            credentials: {
                id: credentialId,
            },
        },
        relations: {
            appointments: true,
        }
    });

    if(!foundUser){
        throw new Error("User Not Found")
    }

    return{
        id: foundUser.id,
        name: foundUser.name,
        birthdate: foundUser.birthdate,
        email: foundUser.email,
        nDni: foundUser.nDni,
        appointments: foundUser.appointments
    };
}
