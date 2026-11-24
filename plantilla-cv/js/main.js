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

  // Escuchar clic en el botón de tema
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

  // ── Animación de la Timeline al hacer scroll ──
  const timelineItems = document.querySelectorAll('.timeline-item[data-aos]');
  if (timelineItems.length > 0) {
    const timelineObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry, index) => {
          if (entry.isIntersecting) {
            // Retardo escalonado: cada elemento aparece un poco después del anterior
            setTimeout(() => {
              entry.target.classList.add('visible');
            }, index * 150);
            timelineObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );
    timelineItems.forEach((item) => timelineObserver.observe(item));
  }

  // ── Descargar CV como PDF ──
  const pdfBtn = document.getElementById('pdf-download');
  pdfBtn.addEventListener('click', () => {
    // Forzar que las barras de habilidades estén llenas antes de imprimir
    animateSkillBars();

    // Hacer visible toda la timeline
    document.querySelectorAll('.timeline-item').forEach((item) => {
      item.classList.add('visible');
    });

    // Mostrar todos los proyectos (por si están filtrados)
    document.querySelectorAll('.project-card').forEach((card) => {
      card.classList.remove('hidden');
    });

    // Resetear filtro activo a "Todos"
    filterButtons.forEach((b) => b.classList.remove('active'));
    const allBtn = document.querySelector('.filter-btn[data-filter="all"]');
    if (allBtn) allBtn.classList.add('active');

    // Pequeño retardo para que el navegador renderice los cambios
    setTimeout(() => {
      window.print();
    }, 150);
  });

  // ── Terminal interactivo ──
  const terminalInput = document.getElementById('terminal-input');
  const terminalOutput = document.getElementById('terminal-output');

  const commands = {
    help: () => [
      { text: '📋 Comandos disponibles:', cls: 'highlight' },
      { text: '  whoami      → Quién soy' },
      { text: '  skills      → Mis habilidades' },
      { text: '  proyectos   → Mis proyectos' },
      { text: '  formacion   → Mi formación' },
      { text: '  contacto    → Cómo contactarme' },
      { text: '  edad        → Mi edad' },
      { text: '  hobbies     → Mis aficiones' },
      { text: '  quote       → Frase aleatoria motivadora' },
      { text: '  fecha       → Fecha y hora actual' },
      { text: '  clear       → Limpiar terminal' },
      { text: '  exit        → Cerrar sesión' },
    ],
    whoami: () => [
      { text: '👤 Nicolás Abadía', cls: 'success' },
      { text: '   Estudiante de Ingeniería Informática en la UPNA.' },
      { text: '   Apasionado por las nuevas tecnologías, el desarrollo y el futuro.' },
    ],
    skills: () => [
      { text: '🛠️ Habilidades técnicas:', cls: 'highlight' },
      { text: '   ██████████░  HTML y CSS      (90%)' },
      { text: '   ████████░░░  Git             (75%)' },
      { text: '   ███████░░░░  JavaScript      (70%)' },
      { text: '   ██████░░░░░  Python          (60%)' },
      { text: '   █████░░░░░░  Java            (50%)' },
      { text: '   ████░░░░░░░  Bases de datos  (40%)' },
    ],
    proyectos: () => [
      { text: '🗂️ Proyectos destacados:', cls: 'highlight' },
      { text: '   🌐 CV Personal        — HTML, CSS, JS' },
      { text: '   🤖 Chatbot CLI        — Python, NLP' },
      { text: '   🎮 Juego Plataformas  — Java, Swing' },
      { text: '   📊 Dashboard Datos    — Python, Flask, JS' },
    ],
    formacion: () => [
      { text: '🎓 Formación y trayectoria:', cls: 'highlight' },
      { text: '   2023-Presente  Grado Ing. Informática (UPNA)' },
      { text: '   2024           Hackathon NavarTech' },
      { text: '   2025           Certificación Git & GitHub' },
      { text: '   2026           Prácticas en Empresa' },
    ],
    contacto: () => [
      { text: '📬 Contacto:', cls: 'highlight' },
      { text: '   ✉️  tu.usuario@e.unavarra.es' },
      { text: '   💡 Puedes usar el botón "Contactame" arriba.' },
    ],
    edad: () => {
      const nacimiento = new Date(2004, 0, 1); // Ajusta la fecha real
      const hoy = new Date();
      let edad = hoy.getFullYear() - nacimiento.getFullYear();
      const m = hoy.getMonth() - nacimiento.getMonth();
      if (m < 0 || (m === 0 && hoy.getDate() < nacimiento.getDate())) edad--;
      return [{ text: `🎂 Tengo ${edad} años.`, cls: 'success' }];
    },
    hobbies: () => [
      { text: '🎯 Aficiones:', cls: 'highlight' },
      { text: '   🎵 Música' },
      { text: '   🎮 Videojuegos' },
      { text: '   📚 Leer sobre tecnología' },
      { text: '   🏃 Deporte' },
      { text: '   ☕ Café y código' },
    ],
    quote: () => {
      const quotes = [
        '"El único modo de hacer un gran trabajo es amar lo que haces." — Steve Jobs',
        '"Primero resuelve el problema. Luego escribe el código." — John Johnson',
        '"La mejor forma de predecir el futuro es inventarlo." — Alan Kay',
        '"Talk is cheap. Show me the code." — Linus Torvalds',
        '"Cualquier tonto puede escribir código que un ordenador entienda. Los buenos programadores escriben código que los humanos entienden." — Martin Fowler',
        '"git commit -m \\"Un día más, un commit más\\"" — Todos nosotros',
        '"Debuggear es como ser detective en una película de crimen donde tú también eres el asesino." — Filipe Fortes',
      ];
      const random = quotes[Math.floor(Math.random() * quotes.length)];
      return [{ text: `💬 ${random}`, cls: 'highlight' }];
    },
    fecha: () => {
      const now = new Date();
      const opciones = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit', second: '2-digit' };
      return [{ text: `📅 ${now.toLocaleDateString('es-ES', opciones)}`, cls: 'success' }];
    },
  };

  const addLine = (text, cls = '') => {
    const line = document.createElement('div');
    line.className = 'terminal-line';
    const span = document.createElement('span');
    span.className = `terminal-text ${cls}`;
    span.textContent = text;
    line.appendChild(span);
    terminalOutput.appendChild(line);
  };

  const addCommandEcho = (cmd) => {
    const line = document.createElement('div');
    line.className = 'terminal-line';
    const prompt = document.createElement('span');
    prompt.className = 'terminal-prompt';
    prompt.textContent = 'visitor@nicolas-cv:~$';
    const text = document.createElement('span');
    text.className = 'terminal-text cmd';
    text.textContent = cmd;
    line.appendChild(prompt);
    line.appendChild(text);
    terminalOutput.appendChild(line);
  };

  const scrollTerminal = () => {
    terminalOutput.scrollTop = terminalOutput.scrollHeight;
  };

  if (terminalInput) {
    terminalInput.addEventListener('keydown', (e) => {
      if (e.key !== 'Enter') return;
      const raw = terminalInput.value.trim();
      if (!raw) return;

      terminalInput.value = '';
      const cmd = raw.toLowerCase();

      addCommandEcho(raw);

      if (cmd === 'clear') {
        terminalOutput.innerHTML = '';
        scrollTerminal();
        return;
      }

      if (cmd === 'exit') {
        addLine('👋 ¡Hasta luego! Recarga la página para volver.', 'success');
        terminalInput.disabled = true;
        terminalInput.placeholder = 'Sesión cerrada.';
        scrollTerminal();
        return;
      }

      const handler = commands[cmd];
      if (handler) {
        const lines = handler();
        lines.forEach((l) => addLine(l.text, l.cls || ''));
      } else {
        addLine(`❌ Comando no encontrado: "${raw}". Escribe "help" para ver los comandos.`, 'error');
      }

      scrollTerminal();
    });
  }
});
