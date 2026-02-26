function abrirInvitacion() {
    document.querySelector('.envelope-wrapper').classList.add('abrir');

    setTimeout(() => {
        const sobre = document.getElementById('pantalla-sobre');
        sobre.style.opacity = '0';
        setTimeout(() => {
            sobre.classList.add('oculto');
            document.getElementById('contenido-boda').classList.remove('oculto');
            document.body.style.overflow = 'auto';
        }, 1000);
    }, 2000);
}

function countdown() {
    const target = new Date('October 24, 2026 18:00:00').getTime();
    const now = new Date().getTime();
    const gap = target - now;

    if (gap > 0) {
        document.getElementById('dias').innerText = Math.floor(gap / (1000 * 60 * 60 * 24));
        document.getElementById('horas').innerText = Math.floor((gap % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        document.getElementById('minutos').innerText = Math.floor((gap % (1000 * 60 * 60)) / (1000 * 60));
        document.getElementById('segundos').innerText = Math.floor((gap % (1000 * 60)) / 1000);
    }
}
setInterval(countdown, 1000);
countdown();