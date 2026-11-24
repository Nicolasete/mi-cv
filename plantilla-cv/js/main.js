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

  // ── Barras de habilidades animadas ──
  const animateSkillBars = () => {
    document.querySelectorAll('.skill').forEach((skill) => {
      const level = skill.getAttribute('data-level');
      const fill = skill.querySelector('.skill-fill');
      fill.style.width = level + '%';
    });
  };

  // Usar IntersectionObserver para animar al hacer scroll
  const skillsSection = document.querySelector('.skills-grid');
  if (skillsSection) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateSkillBars();
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.3 }
    );
    observer.observe(skillsSection);
  }

  // ── Filtrado de proyectos ──
  const filterButtons = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      // Actualizar botón activo
      filterButtons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');

      projectCards.forEach((card) => {
        const tags = card.getAttribute('data-tags');
        if (filter === 'all' || tags.includes(filter)) {
          card.classList.remove('hidden');
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });
});
