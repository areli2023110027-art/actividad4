function validarFormulario() {

    const nombre = document.querySelector('[name="nombre"]').value.trim();
    const apellido = document.querySelector('[name="apellido"]').value.trim();
    const email = document.querySelector('[name="email"]').value.trim();

    if (nombre === "") {
        alert("El nombre es obligatorio");
        return false;
    }

    if (apellido === "") {
        alert("El apellido es obligatorio");
        return false;
    }

    if (!email.includes("@")) {
        alert("Ingrese un correo válido");
        return false;
    }

    return true;
}