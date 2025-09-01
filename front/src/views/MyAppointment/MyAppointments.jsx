import AppointmentCard from "../../components/AppointmentCard/AppointmentCard";
import styles from "./MyAppointments.module.css"
import {useEffect, useState} from "react";
import axios from "axios";
import AppointmentForm from "../../components/AppointmentForm/AppointmentForm";
import { useNavigate } from "react-router-dom"; 

const MyAppointments = () => {

    const [appointments, setAppointments] = useState([]);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(false)
    const navigate = useNavigate()

    const getAppointments = async (userId) => {
        setLoading(true)
        setError(null);
        try {
            
            const response = await axios.get(`http://localhost:3000/appointments?userId=${userId}`);
            setAppointments(response.data);

            localStorage.setItem("appointments" , JSON.stringify(response.data));
        } catch (error) {
            console.error("Error al cargar turnos:", error);
            setError("No tienes turnos registrados o hubo un error al cargarlos.");
            setAppointments([]); 
        } finally{ 
            setLoading(false);
        }
    };

    const handleAddAppointment = () => {
        const user = JSON.parse(localStorage.getItem("user"));
        if(user && user.id){
            getAppointments(user.id)
        }else {
            navigate("/")
        }
        // setAppointments((prevState) => [...prevState, appointment]);
    };

    const handleCancelAppointment = () => {
        const user = JSON.parse(localStorage.getItem("user"));
        if (user && user.id) {
            getAppointments(user.id)
        } else {
            navigate("/"); 
        }
    }
 
    useEffect(() => {
        const user = JSON.parse(localStorage.getItem("user"));

        if (!user || !user.id) { 
            navigate("/"); 
        } else {
            getAppointments(user.id); 
        }
        
    }, [navigate]); 
    return (
        <main className={styles.myAppointmentContainer}>
            <h2>Reservar Turno</h2>
            <AppointmentForm onAddAppointment={handleAddAppointment} existingAppointments={appointments}/>
            <h2>Mis Turnos</h2> 
            <div className={styles.appointmentList}>
                { loading ? ( <h3>Cargando turnos... </h3> 
                ):
                    error ? (
                        <h3>{error}</h3>
                    ) : (
                        appointments.length > 0 ? (
                            appointments.map((appointment) => (
                                <AppointmentCard 
                                    key={appointment.id} 
                                    appointment={appointment}  
                                    onCancel={handleCancelAppointment}
                                /> 
                            ))
                        ) : (
                        <h3>No tienes turnos registrados en este momento.</h3> 
                    )
                )}
            </div>
        </main>
    );
}

export default MyAppointments;