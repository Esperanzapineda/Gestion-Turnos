import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity({
    name: "credentials"
})
export class Credential {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({
        length: 1000,
        unique: true   //valida dentro de la base de datos si el username esta reptido o no 
    })
    username: string;

    @Column()
    password: string;
}