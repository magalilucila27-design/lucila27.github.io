
const URL_BASE_DATOS = "https://script.google.com/macros/s/AKfycbwptSh9jbuARpf8QknYn-CQMpAaaA2JafZvyemhjT9FM_gAbiLgeF5uh7s6t9fbdFLy/exec";


const menuBtn = document.getElementById("menuBtn");
const menu = document.getElementById("menu");

if (menuBtn && menu) {
    menuBtn.addEventListener("click", () => {
        menu.classList.toggle("abierto");
    });

    document.querySelectorAll("#menu a").forEach(enlace => {
        enlace.addEventListener("click", () => {
            menu.classList.remove("abierto");
        });
    });
}


const formulario = document.getElementById("formConsulta");
const mensaje = document.getElementById("mensaje");
const boton = document.getElementById("btnEnviar");

formulario.addEventListener("submit", async (e) => {
    e.preventDefault();

    const nombre = document.getElementById("nombre").value.trim();
    const dni = document.getElementById("dni").value.trim();
    const telefono = document.getElementById("telefono").value.trim();
    const curso = document.getElementById("curso").value;
    const categoria = document.getElementById("categoria").value;
    const descripcion = document.getElementById("descripcion").value.trim();

    mensaje.textContent = "";
    mensaje.className = "";

    if (!nombre || !dni || !curso || !categoria || !descripcion) {
        mostrarMensaje("Completá todos los campos obligatorios.", false);
        return;
    }

    if (!/^\d{7,8}$/.test(dni)) {
        mostrarMensaje("El DNI debe tener 7 u 8 números.", false);
        return;
    }

    if (telefono && !/^[0-9+\s()\-]{6,20}$/.test(telefono)) {
        mostrarMensaje("Ingresá un teléfono válido.", false);
        return;
    }

    if (descripcion.length < 10) {
        mostrarMensaje("La descripción debe tener al menos 10 caracteres.", false);
        return;
    }

    boton.disabled = true;
    boton.textContent = "Enviando...";

    const datos = {
        nombre,
        dni,
        telefono,
        curso,
        categoria,
        descripcion
    };

    try {
        await fetch(URL_BASE_DATOS, {
            method: "POST",
            mode: "no-cors",
            headers: {
                "Content-Type": "text/plain;charset=utf-8"
            },
            body: JSON.stringify(datos)
        });

        mostrarMensaje(
            "Consulta enviada. Verificá su registro en la planilla.",
            true
        );

        formulario.reset();

    } catch (error) {
        console.error("Error al enviar:", error);

        mostrarMensaje(
            "No se pudo enviar la consulta. Intentá nuevamente.",
            false
        );

    } finally {
        boton.disabled = false;
        boton.textContent = "Enviar consulta →";
    }
});


function mostrarMensaje(texto, exito) {
    mensaje.textContent = texto;
    mensaje.className = exito ? "exito" : "error";
}

