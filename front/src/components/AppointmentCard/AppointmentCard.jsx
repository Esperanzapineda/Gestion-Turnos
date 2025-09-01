import styles from "./AppointmentCard.module.css";
import axios from "axios";

const AppointmentCard = ({ appointment, onCancel }) => {
    
    const {id,  date, time, status} = appointment

    const handleCancel = async () => {
        try {

            const appointmentDate = new Date(date + 'T00:00:00');
            const currentDate = new Date()

            appointmentDate.setHours(0, 0, 0, 0); 
            currentDate.setHours(0, 0, 0, 0);



            if (appointmentDate.getTime() <= currentDate.getTime()) {
                throw new Error("El turno se puede cancelar unicamente hasta el dia anterior a la reserva")
            }

            await axios.put(`http://localhost:3000/appointments/cancel/${id}`);
            alert("Turno cancelado con exito")
            onCancel();
        } catch (error) {
            console.error("Error al cancelar el turno: ", error )
            alert(error.message || "Ocurrió un error inesperado al cancelar el turno.");
        }
    }

    return <div className={styles.appointmentCardContainer}>
        <p>
        <strong>Date: {date}</strong>
        </p>

        <p>
        <strong>Time: {time}</strong>
        </p>        
        
        <span className={status == "active" ? styles.active : styles.cancelled}>{status}</span>

        {status == "active" && <button onClick={handleCancel}>Cancelar</button>}
    </div>
}

export default AppointmentCard;