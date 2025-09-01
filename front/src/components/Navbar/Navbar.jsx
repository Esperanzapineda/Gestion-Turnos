import styles from "./Navbar.module.css"
import imgLogo from "../../assets/img/image.png"
import { Link, Navigate, useNavigate } from "react-router-dom"
import { useEffect, useState } from "react"
import iconCerrar from "../../assets/img/cerrar-sesion.png"

const Navbar = ()=>  {

    const [user, setUser] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        setUser(JSON.parse(localStorage.getItem("user")));


        const handleUserChange = () => {
            setUser(JSON.parse(localStorage.getItem("user")));
        };
        window.addEventListener("userChange", handleUserChange)

    }, []);

    const handleLogout = () => {
        localStorage.removeItem("user")
        setUser(null);
        navigate("/")
    }

    return(
        <header className={styles.header}>
            <img src={imgLogo} alt="logo" />

            <nav>
                <ul className={styles.navLinks}>
                    <li>
                    <Link to="/">Home</Link>
                    </li>
                    {user ? (
                        <>
                        <li>
                            <Link to="/appointments">Turnos</Link>
                            </li>
                            <li>
                                <button onClick={handleLogout} >
                                <img src={iconCerrar} alt="iconoCerrarSesion" ></img>
                                </button>
                            </li>
                        </>
                    
                    ) :(
                        <>
                            <li>
                                <Link to="/register">Register</Link>
                            </li>
                            <li>
                                <Link to="/login">Login</Link>
                            </li>
                        </>
                    ) }  
                </ul>
            </nav>
        </header>
    )
}

export default Navbar;