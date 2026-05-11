// Manejo de Registro
const regForm = document.getElementById('regForm');
if(regForm) {
    regForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const datos = { 
            nombre: e.target.nombre.value, 
            email: e.target.email.value, 
            password: e.target.password.value 
        };
        const res = await fetch('/api/auth/register', { 
            method: 'POST', 
            headers: {'Content-Type': 'application/json'}, 
            body: JSON.stringify(datos)
        });
        const data = await res.json();
        alert(data.mensaje);
        if(res.ok) window.location.href = 'login.html';
    });
}

// Manejo de Login
const loginForm = document.getElementById('loginForm');
if(loginForm) {
    loginForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const datos = { 
            email: e.target.email.value, 
            password: e.target.password.value 
        };
        const res = await fetch('/api/auth/login', { 
            method: 'POST', 
            headers: {'Content-Type': 'application/json'}, 
            body: JSON.stringify(datos)
        });
        const data = await res.json();
        if(res.ok) {
            localStorage.setItem('token', data.token); // Guardamos la llave secreta
            window.location.href = 'index.html'; // Lo mandamos a la página principal
        } else {
            alert(data.mensaje);
        }
    });
}