let listaEstudiantes = JSON.parse(localStorage.getItem("estudiantes")) || [];

const URL_CARRERAS = "http://demo3181475.mockable.io/carreras";

//   Este bloque de codigo es para cargas los datos del servicio de mockable.io

async function obtenerCarreras() {
    try {
        const resp = await fetch(URL_CARRERAS);
        const datos = await resp.json();
        cargarCarreras(datos);
    } catch (e) {
        console.error("Error cargando carreras:", e);
    }
}

function cargarCarreras(datos) {
    let select = document.getElementById("carrera");
    select.innerHTML = "";

    datos.carreras.forEach(c => {
        let opt = document.createElement("option");
        opt.value = c;
        opt.textContent = c;
        select.appendChild(opt);
    });
}

obtenerCarreras();

//   El siguiente bloque es para captar los datos ingresados y guardarlos en las variables correspondientes

document.getElementById("btnCrear").addEventListener("click", () => {

    const estudiante = {
        nombres: document.getElementById("nombres").value,
        apellidos: document.getElementById("apellidos").value,
        edad: document.getElementById("edad").value,
        carrera: document.getElementById("carrera").value,
        estrato: document.getElementById("estrato").value,
    };

    // Aqui hacemos que los campos sean obligatorios
    if (!estudiante.nombres || !estudiante.apellidos || !estudiante.edad || !estudiante.estrato) {
        mostrarMensaje("Todos los campos son obligatorios", "red");
        return;
    }

    listaEstudiantes.push(estudiante);
    localStorage.setItem("estudiantes", JSON.stringify(listaEstudiantes));

    mostrarMensaje("Estudiante creado con éxito", "green");
});

function mostrarMensaje(texto, color) {
    const msg = document.getElementById("mensaje");
    msg.textContent = texto;
    msg.style.color = color;
}

//   Este bloque es para mostrar la inforación de los datos de los estudiantes anteriormente solicitados

function listarEstudiantes() {
    const tabla = document.querySelector("#tablaEstudiantes tbody");
    tabla.innerHTML = "";

    if (listaEstudiantes.length === 0) {
        tabla.innerHTML = `<tr><td colspan="6">No hay estudiantes registrados</td></tr>`;
        return;
    }

    listaEstudiantes.forEach((est, index) => {
        tabla.innerHTML += `
            <tr>
                <td>${index}</td>
                <td>${est.nombres}</td>
                <td>${est.apellidos}</td>
                <td>${est.edad}</td>
                <td>${est.carrera}</td>
                <td>${est.estrato}</td>
            </tr>
        `;
    });
}

//   Esta funcion es para eliminar los datos de los estudiantes mediante el ID que se le asigna en la tabla

document.getElementById("btnEliminar").addEventListener("click", () => {
    let id = Number(document.getElementById("idEliminar").value);
    let msg = document.getElementById("msgEliminar");

    if (isNaN(id) || id < 0 || id >= listaEstudiantes.length) {
        msg.textContent = "ID inválido";
        msg.style.color = "red";
        return;
    }

    listaEstudiantes.splice(id, 1);
    localStorage.setItem("estudiantes", JSON.stringify(listaEstudiantes));

    msg.textContent = "Estudiante eliminado correctamente";
    msg.style.color = "green";

    document.getElementById("idEliminar").value = "";
});

//   Aquí se crea el evento del boton para poder navegar en las diferentes opciones

document.getElementById("btnCrearTab").onclick = () => mostrarSeccion("crear");
document.getElementById("btnListarTab").onclick = () => { mostrarSeccion("listar"); listarEstudiantes(); };
document.getElementById("btnEliminarTab").onclick = () => mostrarSeccion("eliminar");

function mostrarSeccion(sec) {
    document.querySelectorAll(".seccion").forEach(s => s.classList.add("oculto"));
    document.querySelectorAll(".nav button").forEach(b => b.classList.remove("activo"));

    if (sec === "crear") {
        document.getElementById("seccionCrear").classList.remove("oculto");
        document.getElementById("btnCrearTab").classList.add("activo");
    }
    if (sec === "listar") {
        document.getElementById("seccionListar").classList.remove("oculto");
        document.getElementById("btnListarTab").classList.add("activo");
    }
    if (sec === "eliminar") {
        document.getElementById("seccionEliminar").classList.remove("oculto");
        document.getElementById("btnEliminarTab").classList.add("activo");
    }
}
