export default function validate(form) {
    
    const errors = {};

    const nameClean = form.name ? form.name.trim(): '';
    if(!nameClean){
        errors.name = "el nombre es requerido"
    }else if(nameClean.length < 3){
        errors.name = "El nombre debe tener un minimo de 3 caracters"
    }

    const emailClean = form.email ? form.email.trim() : '';
    if (!emailClean) {
        errors.email = "El email es requerido";
    } else if (!/^\S+@\S+\.\S+$/.test(emailClean)) {
        errors.email = "El formato del email es inválido";
    }

    if (!form.birthdate) {
        errors.birthdate = "La fecha de nacimiento es requerida";
    }else{
        const birthdate = new Date(form.birthdate + 'T00:00:00');
        const today = new Date();
        
        if(isNaN(birthdate.getTime())){
            errors.birthdate = "la fecha de nacimiento no es valida"
        }else {
            let age = today.getFullYear() - birthdate.getFullYear();

            const monthDifference = today.getMonth() - birthdate.getMonth();
            const dayDifference = today.getDate() - birthdate.getDate();

            if (monthDifference < 0 || (monthDifference === 0 && dayDifference < 0)) {
                age--;
            }

            if (age < 18) {
                errors.birthdate = "Debes ser mayor de 18 años para registrarte";
            }
            
            if (birthdate > today) {
                errors.birthdate = "La fecha de nacimiento no puede ser en el futuro";
            }
        }
    }

    const nDniClean = form.nDni ? form.nDni.trim() : '';
    if (!nDniClean) {
        errors.nDni = "El nDni es requerido";
    }else if (nDniClean.length < 7 || form.nDni.length > 10){
        errors.nDni = "El numero de documento no es valido "
    } else if (!/^\d+$/.test(nDniClean)){
        errors.nDni = "El nDni solo puede contener digitos"
    }

    const usernameClean = form.username ? form.username.trim() : '';
    if (!usernameClean) {
        errors.username = "El nombre de usuario es requerido";
    }else if (form.name.length < 3){
        errors.name = "El  Nombre tiene que tener un minimo de 3 caracteres"
    }

    const passwordClean = form.password ? form.password.trim() : '';
    if (!passwordClean) {
        errors.password = "La contraseña es requerida";
    } else if (form.password.length < 6) {
        errors.password = "La contraseña debe tener al menos 6 caracteres";
    }
    return errors;
}