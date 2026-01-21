/**
 * CV Interactivo DIEGO SANCHEZ LEON
 * Funcionalidad mínima: Modo Oscuro y Copiar Email
 */

document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Selector de Tema (Dark Mode)
    const toggleBtn = document.getElementById('toggle-dark-mode');
    const currentTheme = localStorage.getItem('theme');

    if (currentTheme === 'dark') {
        document.documentElement.setAttribute('data-theme', 'dark');
        toggleBtn.textContent = '☀️';
    }

    toggleBtn.addEventListener('click', () => {
        let theme = document.documentElement.getAttribute('data-theme');
        if (theme === 'dark') {
            document.documentElement.removeAttribute('data-theme');
            localStorage.setItem('theme', 'light');
            toggleBtn.textContent = '🌙';
        } else {
            document.documentElement.setAttribute('data-theme', 'dark');
            localStorage.setItem('theme', 'dark');
            toggleBtn.textContent = '☀️';
        }
    });

    // 2. Copiar Email al Portapapeles
    const copyEmailBtn = document.getElementById('copy-email');
    const emailA = document.getElementById('email-link');

    copyEmailBtn.addEventListener('click', () => {
        const email = emailA.innerText;
        navigator.clipboard.writeText(email).then(() => {
            const originalText = copyEmailBtn.innerText;
            copyEmailBtn.innerText = '¡Copiado!';
            copyEmailBtn.classList.add('btn-success');
            
            setTimeout(() => {
                copyEmailBtn.innerText = originalText;
                copyEmailBtn.classList.remove('btn-success');
            }, 2000);
        }).catch(err => {
            console.error('Error al copiar: ', err);
        });
    });

    // 3. Log para consola (easter egg profesional)
    console.log("%c CV de Diego Sánchez León cargado con éxito. ", "background: #2c3e50; color: #fff; font-size: 14px; padding: 10px;");
    console.log("ATS Optimized. Ready for scan.");

});
