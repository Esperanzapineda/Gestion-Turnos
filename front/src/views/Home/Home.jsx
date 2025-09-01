import styles from "./Home.module.css"
import imgBanca from "../../assets/img/Banky.png";

const  Home = () => {
    return (
        <>
            <main className={styles.homeContainer}>
                <div className= {styles.bienvenidos}>
                    <h1>BIENVENIDOS</h1>
                    <img className={styles.banky} src={imgBanca} alt="Banky" />
                </div>
                <hr className={styles.separador} />
                <div className={styles.slogan}>
                    <h1>Adios a las filas. Hola a tu tiempo</h1>
                    <p>
                    Sabemos que tu día es demasiado valioso para pasarlo esperando. Te damos la bienvenida a una nueva forma de visitar el banco, <br />
                    una donde tú tienes el control.Pide tu turno en línea desde donde estés y nosotros te avisaremos cuándo es momento de venir. Tu tiempo es tuyo, úsalo en lo que más importa.
                    </p>
                </div>  
            </main>
            <footer className={styles.footer}>
                <div className={styles.divFooter}>
                    <p>&copy; 2025 Banco Banky. Todos los derechos reservados.</p>
                </div>
            </footer>
        </>
    )
}

export default Home;