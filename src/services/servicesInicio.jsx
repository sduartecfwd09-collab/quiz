//---------------------------------------------------------
// USUARIOS
//---------------------------------------------------------
async function getUsuarios() {
    try {
        const respuestaServidor = await fetch("http://localhost:3001/usuario");
        if (!respuestaServidor.ok) throw new Error(`Error del servidor: ${respuestaServidor.status}`);
        return await respuestaServidor.json();
    } catch (error) {
        console.error("Error al obtener los usuarios", error);
        throw error;
    }
}

async function postUsuarios(usuario) {
    try {
        const respuesta = await fetch("http://localhost:3001/usuario", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(usuario)
        });
        if (!respuesta.ok) throw new Error(`Error del servidor: ${respuesta.status}`);
        return await respuesta.json();
    } catch (error) {
        console.error("Error al guardar el usuario", error);
        throw error;
    }
}

async function putUsuarios(usuario, id) {
    try {
        const respuesta = await fetch("http://localhost:3001/usuario/" + id, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(usuario)
        });
        return await respuesta.json();
    } catch (error) {
        console.error("Error al actualizar los cambios", error);
    }
}

async function deleteUsuarios(id) {
    try {
        const respuesta = await fetch("http://localhost:3001/usuario/" + id, {
            method: "DELETE",
        });
        return await respuesta.json();
    } catch (error) {
        console.error("Error al Eliminar el registro", error);
    }
}

//---------------------------------------------------------
// PINGÜINOS
//---------------------------------------------------------
async function getPinguinos() {
    try {
        const resp = await fetch("http://localhost:3001/pinguinos");
        if (!resp.ok) throw new Error(`Error del servidor: ${resp.status}`);
        return await resp.json();
    } catch (error) {
        console.error("Error al obtener los pingüinos", error);
        throw error;
    }
}
async function postPinguino(pinguino) {
    try {
        const resp = await fetch("http://localhost:3001/pinguinos", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(pinguino)
        });
        return await resp.json();
    } catch (error) {
        console.error("Error al guardar el pingüino", error);
        throw error;
    }
}
async function putPinguino(pinguino, id) {
    try {
        const resp = await fetch("http://localhost:3001/pinguinos/" + id, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(pinguino)
        });
        return await resp.json();
    } catch (error) {
        console.error("Error al actualizar pingüino", error);
    }
}
async function deletePinguino(id) {
    try {
        const resp = await fetch("http://localhost:3001/pinguinos/" + id, {
            method: "DELETE",
        });
        return await resp.json();
    } catch (error) {
        console.error("Error al eliminar el pingüino", error);
    }
}

//---------------------------------------------------------
// PREGUNTAS (BUZON)
//---------------------------------------------------------
async function getPreguntas() {
    try {
        const resp = await fetch("http://localhost:3001/preguntas");
        if (!resp.ok) throw new Error(`Error del servidor: ${resp.status}`);
        return await resp.json();
    } catch (error) {
        console.error("Error al obtener las preguntas", error);
        throw error;
    }
}
async function postPregunta(pregunta) {
    try {
        const resp = await fetch("http://localhost:3001/preguntas", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(pregunta)
        });
        return await resp.json();
    } catch (error) {
        console.error("Error al guardar la pregunta", error);
        throw error;
    }
}
async function putPregunta(pregunta, id) {
    try {
        const resp = await fetch("http://localhost:3001/preguntas/" + id, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(pregunta)
        });
        return await resp.json();
    } catch (error) {
        console.error("Error al actualizar la pregunta", error);
    }
}
async function deletePregunta(id) {
    try {
        const resp = await fetch("http://localhost:3001/preguntas/" + id, {
            method: "DELETE",
        });
        return await resp.json();
    } catch (error) {
        console.error("Error al eliminar la pregunta", error);
    }
}

//---------------------------------------------------------
// CONTACTO
//---------------------------------------------------------
async function getContacto() {
    try {
        const resp = await fetch("http://localhost:3001/contacto");
        if (!resp.ok) throw new Error(`Error del servidor: ${resp.status}`);
        return await resp.json();
    } catch (error) {
        console.error("Error al obtener la info de contacto", error);
        throw error;
    }
}
async function postContacto(contacto) {
    try {
        const resp = await fetch("http://localhost:3001/contacto", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(contacto)
        });
        return await resp.json();
    } catch (error) {
        console.error("Error al guardar contacto", error);
        throw error;
    }
}
async function putContacto(contacto, id) {
    try {
        const resp = await fetch("http://localhost:3001/contacto/" + id, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(contacto)
        });
        return await resp.json();
    } catch (error) {
        console.error("Error al actualizar contacto", error);
    }
}
async function deleteContacto(id) {
    try {
        const resp = await fetch("http://localhost:3001/contacto/" + id, {
            method: "DELETE",
        });
        return await resp.json();
    } catch (error) {
        console.error("Error al eliminar contacto", error);
    }
}

const services = {
    getUsuarios, postUsuarios, putUsuarios, deleteUsuarios,
    getPinguinos, postPinguino, putPinguino, deletePinguino,
    getPreguntas, postPregunta, putPregunta, deletePregunta,
    getContacto, postContacto, putContacto, deleteContacto
};

export default services;
