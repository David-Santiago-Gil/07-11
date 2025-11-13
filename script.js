// ===== VARIABLES =====
const form = document.getElementById("formulario");

const campos = [
    "nombre",
    "apellido",
    "email",
    "edad",
    "nacimiento",
    "genero",
    "pais",
    "descripcion",
    "terminos"
];

const barra = document.getElementById("barra");
const descripcion = document.getElementById("descripcion");
const contador = document.getElementById("contador");

// EVENTOS

// ====== ACTUALIZAR PROGRESO ======
function actualizarProgreso() {
    let completados = 0;
    // Excluimos 'terminos' del conteo. Hay 9 campos en total, si 'terminos' es uno, el total de campos a llenar es 8 (9-1).
    // Si la lista 'campos' fuera dinámica, el cálculo sería 'campos.length - 1'.
    const total = campos.length - 1; 

    campos.forEach((id) => {
        const campo = document.getElementById(id);

        // La barra no cuenta el campo 'terminos'
        if (id !== "terminos") {
            // Para el resto de campos (input, select, textarea)
            if (campo && campo.value && campo.value.trim() !== "") {
                completados++;
            }
        }
    });

    const porcentaje = Math.round(((completados / total) * 100));
    // Asignamos el estilo, asegurando que si no se ha completado nada, el porcentaje sea 0
    barra.style.width = (porcentaje > 0 ? porcentaje : 0) + "%";
}


document.addEventListener('DOMContentLoaded', () => {
    // 1. Captura de elementos
    const form = document.getElementById('formulario');
    const descripcionTextArea = document.getElementById('descripcion');
    const contadorElement = document.getElementById('contador');
    const btnEnviar = document.getElementById('btnEnviar');
    const btnBorrar = document.getElementById('btnBorrar');

    // Inicializar y actualizar contador de caracteres
    const maxLen = descripcionTextArea ? descripcionTextArea.maxLength : 150;
    if (descripcionTextArea && contadorElement) {
        contadorElement.textContent = `0/${maxLen} caracteres`;
        descripcionTextArea.addEventListener('input', () => {
            contadorElement.textContent = `${descripcionTextArea.value.length}/${maxLen} caracteres`;
        });
    }

    // ⚡️ AÑADIR LISTENERS PARA ACTUALIZAR EL PROGRESO EN CADA CAMPO
    campos.forEach(id => {
        const campo = document.getElementById(id);
        if (campo) {
            // Usamos 'input' para campos de texto y 'change' para select/date
            // 'input' también funciona bien para la mayoría y es reactivo
            campo.addEventListener('input', actualizarProgreso);
        }
    });
    // -----------------------------------------------------------


    // 2. Evento principal: Validar y descargar JSON
    btnEnviar.addEventListener('click', validarYDescargar);

    // 3. Limpiar formulario y errores al borrar
    btnBorrar.addEventListener('click', () => {
        form.reset();
        document.querySelectorAll('.error').forEach(e => e.textContent = "");
        if (contadorElement) {
            contadorElement.textContent = `0/${maxLen} caracteres`;
        }
        // Restaurar bordes de inputs (se asume que el color base es el rojo del CSS)
        document.querySelectorAll('input, select, textarea').forEach(input => {
            input.style.border = '1px solid var(--color-acento-rojo)';
        });
        
        // ⚡️ BORRAR BARRA DE PROGRESO
        actualizarProgreso(); // Esto establecerá el progreso a 0%
    });


    // --- FUNCIÓN PRINCIPAL DE VALIDACIÓN Y DESCARGA ---
    function validarYDescargar() {
        let valido = true;

        // Función para simplificar la obtención del elemento de error
        const getErrorElement = (idCampo) => {
            let errorElement = document.getElementById(`error-${idCampo}`);
            if (!errorElement) {
                errorElement = document.createElement('p');
                errorElement.className = 'error';
                errorElement.id = `error-${idCampo}`;
                const inputElement = document.getElementById(idCampo);
                if (inputElement) {
                    inputElement.parentNode.appendChild(errorElement);
                } else if (idCampo === 'terminos') {
                    document.querySelector('.campo-checkbox').appendChild(errorElement);
                }
            }
            return errorElement;
        };

        // 1. Limpiamos errores previos
        document.querySelectorAll('.error').forEach(e => e.textContent = "");
        document.querySelectorAll('input, select, textarea').forEach(input => {
            input.style.border = '1px solid var(--color-acento-rojo)';
        });

        const colorError = '#ff073a'; // Usamos el color de acento

        // 2. Validaciones

        // Nombre
        const nombreInput = document.getElementById('nombre');
        if (nombreInput.value.trim() === "") {
            getErrorElement('nombre').textContent = "El nombre es obligatorio.";
            nombreInput.style.border = `2px solid ${colorError}`;
            valido = false;
        }

        // Apellido
        const apellidoInput = document.getElementById('apellido');
        if (apellidoInput.value.trim() === "") {
            getErrorElement('apellido').textContent = "El apellido es obligatorio.";
            apellidoInput.style.border = `2px solid ${colorError}`;
            valido = false;
        }

        // Email
        const emailInput = document.getElementById('email');
        const emailVal = emailInput.value.trim();
        if (emailVal === "" || !emailVal.includes("@")) {
            getErrorElement('email').textContent = "Ingrese un correo válido.";
            emailInput.style.border = `2px solid ${colorError}`;
            valido = false;
        }

        // Edad
        const edadInput = document.getElementById('edad');
        const edadVal = parseInt(edadInput.value);
        if (edadInput.value === "" || edadVal < 1 || edadVal > 120) {
            getErrorElement('edad').textContent = "Ingrese una edad válida.";
            edadInput.style.border = `2px solid ${colorError}`;
            valido = false;
        }

        // Fecha de Nacimiento
        const nacimientoInput = document.getElementById('nacimiento');
        if (nacimientoInput.value === "") {
            getErrorElement('nacimiento').textContent = "Seleccione una fecha.";
            nacimientoInput.style.border = `2px solid ${colorError}`;
            valido = false;
        }

        // Género
        const generoInput = document.getElementById('genero');
        if (generoInput.value === "") {
            getErrorElement('genero').textContent = "Seleccione un género.";
            generoInput.style.border = `2px solid ${colorError}`;
            valido = false;
        }

        // País
        const paisInput = document.getElementById('pais');
        if (paisInput.value.trim() === "") {
            getErrorElement('pais').textContent = "Ingrese un país.";
            paisInput.style.border = `2px solid ${colorError}`;
            valido = false;
        }

        // Descripción
        const descripcionInput = document.getElementById('descripcion');
        if (descripcionInput.value.trim() === "") {
            getErrorElement('descripcion').textContent = "Ingrese una descripción.";
            descripcionInput.style.border = `2px solid ${colorError}`;
            valido = false;
        }

        // Términos
        const terminosInput = document.getElementById('terminos');
        if (!terminosInput.checked) {
            getErrorElement('terminos').textContent = "Debe aceptar los términos.";
            valido = false;
        }


        // 3. Generar y descargar JSON si es válido
        if (valido) {
            const datos = {
                nombre: document.getElementById('nombre').value.toUpperCase(),
                apellido: document.getElementById('apellido').value.toUpperCase(),
                email: emailInput.value,
                edad: edadVal,
                nacimiento: nacimientoInput.value,
                genero: generoInput.value,
                pais: paisInput.value,
                descripcion: descripcionInput.value,
                terminos: terminosInput.checked
            };

            const blob = new Blob([JSON.stringify(datos, null, 2)], {
                type: "application/json"
            });
            const url = URL.createObjectURL(blob);
            const a = document.createElement("a");
            a.href = url;
            a.download = "datos_formulario.json";
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);

            alert("✅ Formulario válido. Se ha generado el archivo JSON.");
        }

        return valido;
    }
});