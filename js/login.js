/*Detecta cuando envias el formulario*/
document.getElementById('loginForm').addEventListener('submit',function(e) { 
e.preventDefault(); /*evita que la pagina se recargue*/

/*obtiene los datos*/
const email = document.getElementById('email');
const password = document.getElementById('password');

resetValidation();/*resetea los errores/los borra*/

let isValid = true;/* sirve para ver si todo esta correcto*/

/* validar el email*/
if(!email.value.trim() || !isValidEmail(email.value)) { /* verifican si esta vacio y es correcto*/
    setInvalid(email);
    isValid=false; /*marca un error*/
}

/*valida la contraseña*/
if (!password.value.trim()) {
    setInvalid(password);
    isValid = false; /*solo entra si no hubo errores*/
}

if (isValid) {
    const successMessage = document.querySelector('.success-message');
    successMessage.style.display = 'block';

    //Guardar email en localStorage para usarlo en la página de inicio
    localStorage.setItem('userEmail',email.value);
    
    //Redireccionar  a otra pagina después de 2 segundos
    setTimeout(() => {
        window.location.href = 'index.html';
    }, 2000);
 }
});

/*validar el gmail*/
function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}
/*marca un campo como incorrecto*/
function setInvalid(element) {
    element.classList.add('is-invalid');
}
/*limpia todos los errores y oculta el mensaje de exito*/
function resetValidation () {
    document.querySelectorAll('.is-invalid').forEach(element => { /*encunetra todos los inputs con error*/
        element.classList.remove('is-invalid');/*limpia los errores*/
    });
    document.querySelector('.success-message').style.display = 'none' /*oculta el exito*/
}