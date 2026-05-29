const btnAgregar = document.getElementById('btnAgregar');
const tablaEstudiantes = document.getElementById('tablaEstudiantes'); // Corregido el nombre de la variable

let contador = 1;
let editandoFila = null;

btnAgregar.addEventListener('click', () => {
    // Obtenemos los elementos de los inputs completos para poder manejarlos abajo
    const nombreInput = document.getElementById('nombre');
    const cuentasInput = document.getElementById('cuentas');
    const carreraInput = document.getElementById('carrera');

    // Validación de campos vacíos
    if (nombreInput.value.trim() === "" || cuentasInput.value.trim() === "" || carreraInput.value.trim() === "") {
        alert("Por favor, complete todos los campos.");
        return;
    }

    // SI ESTAMOS EDITANDO UNA FILA
    if (editandoFila) {
        editandoFila.cells[1].textContent = nombreInput.value;
        editandoFila.cells[2].textContent = cuentasInput.value;
        editandoFila.cells[3].textContent = carreraInput.value;

        btnAgregar.textContent = "Agregar";
        editandoFila = null;
    } 
    // SI ES UN REGISTRO NUEVO
    else {
        let fila = document.createElement('tr');
        
        fila.innerHTML = `
            <td>${contador}</td>
            <td>${nombreInput.value}</td>
            <td>${cuentasInput.value}</td>
            <td>${carreraInput.value}</td>
            <td></td> 
        `;

        // Botón Eliminar
        const btnEliminar = document.createElement('button');
        btnEliminar.textContent = 'Eliminar';
        btnEliminar.className = 'btn-eliminar';
        btnEliminar.onclick = function() {
            fila.remove();
            actualizarNumeracion();
        };

        // Botón Editar
        const btnEditar = document.createElement('button');
        btnEditar.textContent = 'Editar';
        btnEditar.className = 'btn-editar';
        btnEditar.onclick = function() {
            nombreInput.value = fila.cells[1].textContent;
            cuentasInput.value = fila.cells[2].textContent;
            carreraInput.value = fila.cells[3].textContent;

            btnAgregar.textContent = "Guardar Cambios";
            editandoFila = fila;
        };

        // Añadir botones a la celda de acciones (celda número 4)
        const celdaAcciones = fila.cells[4];
        celdaAcciones.appendChild(btnEditar);
        celdaAcciones.appendChild(btnEliminar);

        // Añadir la fila completa a la tabla
        tablaEstudiantes.appendChild(fila);
        contador++;
    }

    // Limpiar los campos del formulario
    nombreInput.value = '';
    cuentasInput.value = '';
    carreraInput.value = '';
});

function actualizarNumeracion() {
    const filas = tablaEstudiantes.getElementsByTagName('tr');
    contador = 1;
    for (let i = 0; i < filas.length; i++) {
        filas[i].cells[0].textContent = contador;
        contador++;
    }
}