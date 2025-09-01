export const validateLogin = (form) => {
    const errors = {}

    if (!form.username) {
        errors.username = "El nombre de usuario es requerido";
    }else if (form.username.length < 3){
        errors.name = "El  Nombre tiene que tener un minimo de 3 caracteres"
    }

    if (!form.password) {
        errors.password = "La contraseña es requerida";
    } else if (form.password.length < 6) {
        errors.password = "La contraseña debe tener al menos 6 caracteres";
    }

    return errors
}