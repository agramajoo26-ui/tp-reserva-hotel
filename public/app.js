document.addEventListener('DOMContentLoaded', () => {
    cargarHabitaciones();
    verificarLogin();

    // Escuchamos cuando el usuario hace clic en "Confirmar Reserva"
    const formulario = document.getElementById('formulario-reserva');
    if (formulario) {
        formulario.addEventListener('submit', async (e) => {
            e.preventDefault(); // Evita que la página se recargue

            // Juntamos los datos que escribió el usuario
            const nuevaReserva = {
                habitacion_id: document.getElementById('habitacion_id').value,
                nombre_cliente: document.getElementById('nombre_cliente').value,
                fecha_ingreso: document.getElementById('fecha_ingreso').value,
                fecha_salida: document.getElementById('fecha_salida').value
            };

            try {
                const token = localStorage.getItem('token');
                if (!token) {
                    alert('Debes iniciar sesión para poder reservar.');
                    window.location.href = 'login.html';
                    return;
                }

                // Se lo mandamos a nuestro servidor por POST, adjuntando el Token
                const respuesta = await fetch('/api/reservas', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${token}`
                    },
                    body: JSON.stringify(nuevaReserva)
                });

                const resultado = await respuesta.json();

                if (respuesta.ok) {
                    alert('🎉 ' + resultado.mensaje);
                    formulario.reset(); 
                    cargarHabitaciones(); // Recargamos para que se actualice la disponibilidad
                } else {
                    alert('❌ Hubo un error: ' + resultado.mensaje);
                }
            } catch (error) {
                console.error('Error al guardar:', error);
                alert('Error de conexión con el servidor.');
            }
        });
    }
});

// Función para traer las habitaciones y mostrarlas en pantalla
async function cargarHabitaciones() {
    try {
        const respuesta = await fetch('/api/habitaciones');
        const habitaciones = await respuesta.json();

        const contenedor = document.getElementById('lista-habitaciones');
        const selectHabitacion = document.getElementById('habitacion_id');
        
        contenedor.innerHTML = ''; 
        selectHabitacion.innerHTML = '<option value="">Seleccioná una habitación...</option>';

        habitaciones.forEach(hab => {
            // Evaluamos si está disponible para ponerle un cartelito visual
            const estadoVisual = hab.disponible ? '<span style="color: #22c55e; font-weight: bold;">🟢 Disponible</span>' : '<span style="color: #ef4444; font-weight: bold;">🔴 Ocupada</span>';

            // 1. Las mostramos en la lista visual (todas)
            const div = document.createElement('div');
            div.className = 'habitacion';
            div.innerHTML = `<strong>Habitación ${hab.numero_habitacion}</strong> - Tipo: ${hab.tipo} - Precio: $${hab.precio} <br><br> ${estadoVisual}`;
            contenedor.appendChild(div);

            // 2. Al formulario SOLO agregamos las que están disponibles
            if (hab.disponible) {
                const option = document.createElement('option');
                option.value = hab.id;
                option.textContent = `Habitación ${hab.numero_habitacion} (${hab.tipo})`;
                selectHabitacion.appendChild(option);
            }
        });

    } catch (error) {
        console.error('Error al cargar habitaciones:', error);
        document.getElementById('lista-habitaciones').innerHTML = 'Error al cargar los datos.';
    }
}

// Función para revisar si el usuario está logueado y qué ROL tiene
function verificarLogin() {
    const token = localStorage.getItem('token');
    const menuUsuario = document.getElementById('menu-usuario');
    const seccionReserva = document.getElementById('seccion-reserva'); 

    if (token) {
        try {
            const payload = JSON.parse(atob(token.split('.')[1]));
            let botonAdmin = '';

            if (payload.rol === 'admin') {
                botonAdmin = '<a href="admin.html" style="background-color: #1db954; color: #000; padding: 8px 20px; border-radius: 50px; text-decoration: none; font-weight: 700; font-size: 0.9rem;"> Panel Admin</a>';
                if (seccionReserva) seccionReserva.style.display = 'none';
            } else {
                if (seccionReserva) seccionReserva.style.display = 'block';
            }

            // Aumentamos el "gap" a 35px para que haya más espacio entre botones
            menuUsuario.innerHTML = `
                <div style="display: flex; align-items: center; gap: 35px;">
                    ${botonAdmin}
                    <span style="font-weight: 600; color: #1db954; font-size: 0.9rem;">✅ Sesión activa</span>
                    <button onclick="cerrarSesion()" style="width: auto !important; padding: 8px 20px !important; margin: 0 !important; font-size: 0.9rem;">Cerrar Sesión</button>
                </div>
            `;
        } catch (e) {
            console.error("Error al leer el token");
        }
    } else {
        if (seccionReserva) seccionReserva.style.display = 'none';
        
        // Aumentamos el "gap" a 35px acá también
        menuUsuario.innerHTML = `
            <div style="display: flex; align-items: center; gap: 35px;">
                <a href="login.html" style="color: #ffffff; text-decoration: none; font-weight: 600; font-size: 0.9rem; transition: color 0.2s;" onmouseover="this.style.color='#1db954'" onmouseout="this.style.color='#ffffff'">Iniciar Sesión</a>
                <a href="register.html" style="background-color: #1db954; color: #000; padding: 8px 20px; border-radius: 50px; text-decoration: none; font-weight: 700; font-size: 0.9rem;">Registrarse</a>
            </div>
        `;
    }
}

// Función para el botón de Cerrar Sesión
window.cerrarSesion = function() {
    localStorage.removeItem('token'); // Borramos la llave
    alert('Sesión cerrada correctamente. ¡Vuelva pronto!');
    window.location.reload(); // Recargamos la página
};