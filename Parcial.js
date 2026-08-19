let empleados = [];
const formulario = document.getElementById("Formulario");

const errores = document.getElementById("errores");
const listaEmpleados = document.getElementById("listaEmpleados");

const nombre = document.getElementById("nombre");
const fecha = document.getElementById("fecha");
const nit = document.getElementById("nit");

formulario.addEventListener("submit", function(event) {
    event.preventDefault();
    errores.innerHTML = "";
    let verdad = true;

    if(nombre.value === "") {
        verdad = false;
        errores.innerHTML += "Nombre es obligatorio ";
    }

    if(fecha.value === "") {
        verdad = false;
        errores.innerHTML += "La fecha es obligatoria ";
    }

    if(nit.value === "") {
        verdad = false;
        errores.innerHTML += "El NIT es obligatorio ";
    }

    if(verdad === true) {
        let empleado = { 
            nombre: nombre.value, fecha: fecha.value, nit: nit.value
        };

        empleados.push(empleado);
        console.log(empleados);
        listaEmpleados.innerHTML += `
            <div class="empleado">
                <p> <b>Nombre:</b> ${empleado.nombre} <b> / Fecha de nacimiento:</b> ${empleado.fecha} <b> / NIT:</b> ${empleado.nit}</p>
            </div>
        `;

        formulario.reset();
        errores.innerHTML = "El empleado fue registrado correctamente";
    }

});