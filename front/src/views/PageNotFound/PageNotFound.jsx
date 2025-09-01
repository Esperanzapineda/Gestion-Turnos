import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import styles from "./PageNotFound.module.css"
import imgError from "../../assets/img/not-found.png"

function PegeNotFound() {
    const navigate = useNavigate();
    const [countdown, setCountdown] = useState(5);

    useEffect(() => {
        const countdownInterval = setInterval(() => {
            setCountdown((prevCountdown) => prevCountdown -1);
        }, 1000);

        const navigatePageTimeout = setTimeout(() => {
            clearInterval(countdownInterval);
            navigate("/");
        }, 5000)

        return () => {
            clearInterval(countdownInterval);
            clearTimeout(navigatePageTimeout);
        };
    }, [navigate]);

    return (
        <div  className={styles.div}>
            <img className={styles.notFound} src={imgError} alt="image-error" />
            <h1 className={styles.error}>404</h1>
            <h2>Pagina no encontrada</h2>
            <p>Vas a ser redirigido a la pagina principal en  {countdown}  {countdown === 1 ? "segundo" : "segundos"}</p>
        </div>
    )
}


export default PegeNotFound;