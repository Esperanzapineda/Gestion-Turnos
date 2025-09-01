import { Request, Response } from "express";
import { createUserService, getAlllUsersService, getUserByIdService, loginUserService } from "../services/userService";
import { USerResponseDTO } from "../dtos/UserDto";
import { validateCredential } from "../services/credentialService";

export const getAllUsers = async (req: Request, res: Response) => {
    try {
        const users: USerResponseDTO[] = await getAlllUsersService();
        res.status(200).json({users})
    } catch (error: unknown) {
        res.status(500).json({ message: error instanceof Error? error.message: "Unknown Error"})
    }
};

export const getUserById = async (req: Request, res: Response) => {
    try {
        const {id} = req.params;
        const user: USerResponseDTO = await getUserByIdService(Number(id));
        res.status(200).json({user})
    } catch (error: unknown) {
        if(error instanceof Error && error.message == 'User Not Found'){
            res.status(404).json({ 
                message: error.message})
        }
        res.status(500).json({ message: error instanceof Error? error.message: "Unknown Error"})
    }
};

export const register = async (req: Request, res: Response) => {
    try {
        const user: USerResponseDTO = await createUserService(req.body);
        res.status(201).json({user})
    } catch (error: unknown) {
        if(error instanceof Error && error.message == 'User Not Found'){
            res.status(400).json({ 
            message: error.message})
        }
        res.status(500).json({ message: error instanceof Error? error.message: "Unknown Error"})
    }
};

export const login = async (req: Request, res: Response) => {
    try {
        const {username , password} = req.body;
        const user: USerResponseDTO = await loginUserService(username, password);
        res.status(200).json({
            login: true,
            user,
        })
    } catch (error: unknown) {
        if(error instanceof Error && error.message == 'User Not Found'){
            res.status(400).json({ 
            message: error.message})
        }
        res.status(500).json({ message: error instanceof Error? error.message: "Unknown Error"})
    }   
}