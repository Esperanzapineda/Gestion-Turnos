import { ErrorMessage, Field, Form, Formik } from "formik";
import { validateAppointmentForm } from "../../helpers/validateAppoinmentForm";
import axios from "axios";
import styles from "./AppoinmetnForm.module.css"


function AppointmentForm({ onAddAppointment, existingAppointments }) {

    const initialState = {
        date: "",
        time: ""
    };

    const handleSubmit = async (values) => {
        try {

            const user = JSON.parse(localStorage.getItem("user"));

            const response = await axios.post("http://localhost:3000/appointments/schedule", {
                ...values,
                userId: user.id,
            });

            onAddAppointment(response.data);
            alert("Turno reservado con exito")
            
        } catch (error) {
            console.error(error);
            alert("Error al reservar el turno. por favor, intentelo de nuevo");

        }
    }
    
    
    const hours = [
        "9:00",
        "10:00",
        "11:00",
        "12:00",
        "14:00",
        "15:00",
        "16:00",
        "17:00"
    ]

    return (
        <Formik initialValues={initialState} validate={(values) => validateAppointmentForm(values, existingAppointments)} onSubmit={handleSubmit}>
            <Form>
                <div>
                    <label> Fecha de reserva </label>
                    <Field type="date" name="date" />
                    <p className={styles.error}>
                        <ErrorMessage name="date" />
                    </p>
                </div>

                <div>
                    <label> Hora </label>
                    <Field as="select" name="time">
                        {hours.map((hour, index) => (
                            <option value={hour} key={index}> {hour} </option>
                        ))}
                    </Field>
                    <p>
                        <ErrorMessage name="time" />
                    </p>
                </div>
                <button type="submit">Reservar</button>
            </Form>
        </Formik>
    )   
}

export default AppointmentForm;