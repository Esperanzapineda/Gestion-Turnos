import { useState } from "react";
import { validateLogin } from "../../helpers/validateLogin";
import axios from "axios";
import styles from "./Login.module.css"
import { useNavigate } from "react-router-dom";

const Login = () => {

    const navigate = useNavigate();

    const [formLogin, setFormLogin] = useState({
        username: "",
        password: "",
    });

    const [errors, setErrors] = useState({
        username: "",
        password: "",
    });

    const handleInputChange = (event) => {
        const {name, value} = event.target;

        setFormLogin({
            ...formLogin,
            [name]: value.trim(),
        });
    };

    const handleOnSubmit = async (event) => {

        event.preventDefault();

        const formErrors = validateLogin(formLogin);

        if(Object.keys(formErrors).length > 0){
            setErrors(formErrors);
            return;
        }

        try {
            const url = "http://localhost:3000/users/login";
            const response = await axios.post(url,formLogin);
            alert("Login exitoso");
            console.log("Respuesta", response.data);

            localStorage.setItem("user", JSON.stringify(response.data.user));
            
            window.dispatchEvent(new Event("userChange"));

            setErrors({});
            setFormLogin({ username: "", password: ""})

            navigate("/appointments")
        } catch (error) {
            console.error("Error en el login", error);
            alert("Hubo un error al intentar iniciar sesion.");
        }
    }

    return(
        <form className={styles.form} onSubmit={handleOnSubmit}>
            <h2>LOGIN</h2>
            <div>
                <label htmlFor="">Username:</label>
                <br />
                <input
                    type="text"
                    value={formLogin.username}
                    name="username"
                    onChange={handleInputChange}
                />
                {errors.username && <p style={{ color: 'red' }}>{errors.username}</p>}
            </div>

            <div>
                <label htmlFor="">Password:</label>
                <br />
                <input
                    type="password"
                    value={formLogin.password}
                    name="password"
                    onChange={handleInputChange}
                />
                {errors.password && <p style={{ color: 'red' }}>{errors.password}</p>}
            </div>

            <button type="submit">Ingresar</button>
        </form>
    )
}

export default Login;