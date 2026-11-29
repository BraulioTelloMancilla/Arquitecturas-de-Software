const modalConfirmar = document.getElementById("modal-confirmar");
const mensajeConfirmacion = document.getElementById("modal-confirmar-mensaje");
const botonConfirmar = document.getElementById("confirmar-eliminacion");
const formularioEliminar = document.getElementById("form-eliminar");
const casillasSeleccionadas = document.querySelectorAll(
    'input[name="ids"][form="form-eliminar"]'
);
const instanciaModal = bootstrap.Modal.getOrCreateInstance(modalConfirmar);

let formularioPendiente = null;
let confirmacionAceptada = false;

// Muestra el modal y conserva el formulario que se enviará al confirmar.
function solicitarConfirmacion(formulario, mensaje) {
    formularioPendiente = formulario;
    mensajeConfirmacion.textContent = mensaje;
    instanciaModal.show();
}

// Abre el modal para eliminar una fila o envía el formulario múltiple.
document.addEventListener("click", (evento) => {
    const botonFila = evento.target.closest(".delete-form button[data-nombre]");
    if (botonFila) {
        solicitarConfirmacion(
            botonFila.form,
            `¿Eliminar a ${botonFila.dataset.nombre}?`
        );
    }
});

// Intercepta la eliminación múltiple solo cuando hay empleados seleccionados.
formularioEliminar.addEventListener("submit", (evento) => {
    if (confirmacionAceptada) {
        confirmacionAceptada = false;
        return;
    }

    const cantidad = [...casillasSeleccionadas].filter((casilla) => casilla.checked).length;
    if (cantidad > 0) {
        evento.preventDefault();
        solicitarConfirmacion(
            formularioEliminar,
            `¿Eliminar ${cantidad} empleado(s) seleccionado(s)?`
        );
    }
});

// Envía únicamente el formulario asociado con la confirmación aceptada.
botonConfirmar.addEventListener("click", () => {
    if (!formularioPendiente) {
        return;
    }

    const formulario = formularioPendiente;
    formularioPendiente = null;
    if (formulario === formularioEliminar) {
        confirmacionAceptada = true;
    }
    formulario.requestSubmit();
    instanciaModal.hide();
});

// Descarta cualquier formulario pendiente al cerrar o cancelar el modal.
modalConfirmar.addEventListener("hidden.bs.modal", () => {
    formularioPendiente = null;
});
