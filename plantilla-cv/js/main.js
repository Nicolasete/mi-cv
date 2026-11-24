// Lógica para alternar entre Modo Claro y Modo Oscuro
document.addEventListener('DOMContentLoaded', () => {
  const themeToggleBtn = document.getElementById('theme-toggle');
  const body = document.body;

  // Comprobar preferencia guardada en localStorage o la del sistema operativo
  const savedTheme = localStorage.getItem('cv-theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

  const updateButtonText = (isDark) => {
    themeToggleBtn.textContent = isDark ? '☀️ Modo claro' : '🌙 Modo oscuro';
  };

  // Aplicar tema inicial
  if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
    body.classList.add('dark-mode');
    updateButtonText(true);
  } else {
    body.classList.remove('dark-mode');
    updateButtonText(false);
  }

  // Escuchar clic en el botón
  themeToggleBtn.addEventListener('click', () => {
    const isDarkMode = body.classList.toggle('dark-mode');
    localStorage.setItem('cv-theme', isDarkMode ? 'dark' : 'light');
    updateButtonText(isDarkMode);
  });
});
