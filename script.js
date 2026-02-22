function abrirInvitacion() {
    console.log("Intentando abrir...");
    
    const sobre = document.getElementById('pantalla-sobre');
    const contenido = document.getElementById('contenido-boda');

    // 1. Quitamos la protección del scroll
    document.body.style.overflow = 'auto';

    // 2. Mostramos el contenido (la foto y nombres)
    contenido.classList.remove('oculto');

    // 3. Subimos el sobre
    sobre.style.transform = 'translateY(-100%)';

    // 4. Lo borramos del mapa tras 1 segundo para que no moleste más
    setTimeout(() => {
        sobre.style.display = 'none';
    }, 1000);
}

// Lógica del contador (la dejamos igual que antes)
const fechaBoda = new Date(2026, 9, 24, 0, 0, 0).getTime();
function actualizarReloj() {
    const ahora = new Date().getTime();
    const distancia = fechaBoda - ahora;
    if (document.getElementById('dias')) {
        const d = Math.floor(distancia / (1000 * 60 * 60 * 24));
        const h = Math.floor((distancia % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const m = Math.floor((distancia % (1000 * 60 * 60)) / (1000 * 60));
        document.getElementById('dias').innerText = d;
        document.getElementById('horas').innerText = h;
        document.getElementById('minutos').innerText = m;
    }
}
setInterval(actualizarReloj, 1000);
actualizarReloj();