import axios from "axios";
import { useState } from "react";
import validate from "../../helpers/validateRegister";
import styles from "./Register.module.css";
import { useNavigate } from "react-router-dom";

const Register = ()=> {

    const navigate = useNavigate();

    const [form, setForm] = useState({
        name: "",
        email:  "",
        birthdate:  "",
        nDni:  "",
        username:  "",
        password:  "",
    });

    const [errors , setErrors] = useState({
        name: "",
        email: "",
        birthdate: "",
        nDni: "",
        username: "",
        password: ""
    });

    const handleInputChange = (event) => {
        const {name, value} = event.target;

        setForm({
            ...form,
            [name]:value,
        })
    }

    const handleOnSubmit =  async (event) => {

        event.preventDefault();
        const formErrors = validate(form);

        if(Object.keys(formErrors).length > 0){
            setErrors(formErrors);
            return;
        }

        setErrors({});


        try {
            const url = "http://localhost:3000/users/register";
            const response = await axios.post(url, form);
            console.log("Respuesta del servidor:", response.data);
            alert("¡Usuario registrado con éxito!");

            

            //limpiar los campos del formulario
            setForm({
                name: "",
                email: "",
                birthdate: "",
                nDni: "",
                username: "",
                password: "",
            });

            navigate("/login")
        } catch (error) {
            console.error("Error al registrar el usuario:", error);
            alert("Hubo un error al registrar el usuario. Por favor, intenta de nuevo.");
        }
    }

    //validacion para que el boton aparezca cuando esten los campos completos
    const isButtonDisabled = Object.values(form).some(value => value === "");


    return (
        <form className={styles.form} onSubmit={handleOnSubmit}>
            <h2>REGISTER</h2>
            <div>
                <label htmlFor="">Name:</label>
                <br />
                <input
                    type="text"
                    value={form.name}
                    name="name"
                    placeholder="Maria Perez"
                    onChange={handleInputChange}
                />
                {errors.name && <p style={{ color: 'red' }}>{errors.name}</p>}
            </div>

            <div>
                <label htmlFor="">Email:</label>
                <br />
                <input
                    type="text"
                    value={form.email}
                    name="email"
                    placeholder="example@gmail.com"
                    onChange={handleInputChange}
                />
                {errors.email && <p style={{ color: 'red' }}>{errors.email}</p>}
            </div>

            <div>
                <label htmlFor="">Birthdate:</label>
                <br />
                <input
                    type="date"
                    value={form.birthdate}
                    name="birthdate"
                    onChange={handleInputChange}
                />
                {errors.birthdate && <p style={{ color: 'red' }}>{errors.birthdate}</p>}
            </div>


            <div>
                <label htmlFor="">Document number:</label>
                <br />
                <input
                    type="number"
                    value={form.nDni}
                    name="nDni"
                    placeholder="entre 7 y 10 numeros"
                    onChange={handleInputChange}
                />
                {errors.nDni && <p style={{ color: 'red' }}>{errors.nDni}</p>}
            </div>

            <div>
                <label htmlFor="">Username:</label>
                <br />
                <input
                    type="text"
                    value={form.username}
                    name="username"
                    placeholder="mariap"
                    onChange={handleInputChange}
                />
                {errors.username && <p style={{ color: 'red' }}>{errors.username}</p>}
            </div>

            <div>
                <label htmlFor="">Password:</label>
                <br />
                <input
                    type="password"
                    value={form.password}
                    name="password"
                    placeholder="******"
                    onChange={handleInputChange}
                />
                {errors.password && <p style={{ color: 'red' }}>{errors.password}</p>}
            </div>
            <button type="submit" disabled={isButtonDisabled}>Submit</button>
        </form>
    )
}

export default Register;