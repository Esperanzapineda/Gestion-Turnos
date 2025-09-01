export const validateAppointmentForm = (formData, existingAppointments = []) => {
    const errors = {}


    if(!formData.date){
        errors.date = "La fecha es requerida"
    }else {
        const selectedDate = new Date(formData.date + 'T00:00:00');
        const currentDate = new Date()

        currentDate.setHours(0, 0, 0, 0);
        selectedDate.setHours(0, 0, 0, 0);

        if(selectedDate.getTime() <= currentDate.getTime()){
            errors.date = "La fecha seleccionada debe ser posterior al da actual"
        }

        const dayOfWeek = selectedDate.getDay()
        if(dayOfWeek == 0 || dayOfWeek == 6){
            errors.date = "No se pueden reservar turnos los fines de semana"
        }
    }

    if(!formData.time){
        errors.time ="La hora es requerida"
    }

    const newAppointmentDate = formData.date;
    const newAppointmentTime = formData.time;

    if(newAppointmentDate && newAppointmentTime && existingAppointments.length > 0){
        const isDuplicate = existingAppointments.some(appt => 
            appt.date === newAppointmentDate && 
            appt.time === newAppointmentTime &&
            appt.status === "active"
        );

        if(isDuplicate) {
            errors.time = "Ya tienes un turno reservado àra esta fecha y hora";
           
        }
    }

    return errors
}