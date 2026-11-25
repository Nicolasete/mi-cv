// Lógica principal del CV — Edición GTA VI (Vice City / Leonida)
document.addEventListener('DOMContentLoaded', () => {
  const themeToggleBtn = document.getElementById('theme-toggle');
  const body = document.body;

  // Comprobar preferencia guardada en localStorage o la del sistema operativo
  const savedTheme = localStorage.getItem('cv-theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

  const updateButtonText = (isDark) => {
    themeToggleBtn.textContent = isDark ? '🌅 Vice Sunset' : '🌙 Vice Night';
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

  // ── HUD GTA VI: Toast, Estrellas de Búsqueda y Dinero ──
  const toastEl = document.getElementById('gta-toast');
  const stars = document.querySelectorAll('#wanted-stars .star');
  const hudCashEl = document.getElementById('hud-cash');
  let wantedLevel = 2;
  let cash = 13370;
  let toastTimeout;

  const showToast = (msg) => {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
      toastEl.classList.remove('show');
    }, 2600);
  };

  const formatCash = (amount) => `$ ${amount.toLocaleString('en-US')}`;

  const setWantedLevel = (level) => {
    wantedLevel = Math.max(0, Math.min(5, level));
    stars.forEach((star) => {
      const value = Number(star.getAttribute('data-star'));
      star.classList.toggle('active', value <= wantedLevel);
    });
  };

  const addCash = (amount) => {
    cash += amount;
    if (hudCashEl) hudCashEl.textContent = formatCash(cash);
  };

  stars.forEach((star) => {
    star.addEventListener('click', () => {
      const clicked = Number(star.getAttribute('data-star'));
      const nextLevel = clicked === wantedLevel ? clicked - 1 : clicked;
      setWantedLevel(nextLevel);
      showToast(
        nextLevel === 0
          ? '🕶️ BÚSQUEDA ANULADA'
          : `★ NIVEL DE BÚSQUEDA: ${nextLevel}/5`
      );
    });
  });

  // ── Barras de stats animadas ──
  const animateSkillBars = () => {
    document.querySelectorAll('.skill').forEach((skill) => {
      const level = skill.getAttribute('data-level');
      const fill = skill.querySelector('.skill-fill');
      fill.style.width = level + '%';
    });
  };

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
    animateSkillBars();

    document.querySelectorAll('.timeline-item').forEach((item) => {
      item.classList.add('visible');
    });

    document.querySelectorAll('.project-card').forEach((card) => {
      card.classList.remove('hidden');
    });

    filterButtons.forEach((b) => b.classList.remove('active'));
    const allBtn = document.querySelector('.filter-btn[data-filter="all"]');
    if (allBtn) allBtn.classList.add('active');

    setTimeout(() => {
      window.print();
    }, 150);
  });

  // ── ViceNet // Terminal interactivo ──
  const terminalInput = document.getElementById('terminal-input');
  const terminalOutput = document.getElementById('terminal-output');

  const commands = {
    help: () => [
      { text: '🌴 ViceNet OS — Comandos disponibles:', cls: 'highlight' },
      { text: '  whoami      → Ficha del personaje' },
      { text: '  skills      → Stats técnicos' },
      { text: '  proyectos   → Golpes y proyectos' },
      { text: '  formacion   → Misiones completadas' },
      { text: '  contacto    → Canal iFruit' },
      { text: '  leonida     → Ubicación actual' },
      { text: '  edad        → Edad actual' },
      { text: '  hobbies     → Aficiones' },
      { text: '  quote       → Frase aleatoria' },
      { text: '  fecha       → Fecha y hora' },
      { text: '  wanted      → +1 estrella de búsqueda' },
      { text: '  aezakmi     → Truco: quitar búsqueda' },
      { text: '  hesoyam     → Truco: +$250,000 en el HUD' },
      { text: '  clear       → Limpiar terminal' },
      { text: '  exit        → Desconectar de ViceNet' },
    ],
    whoami: () => [
      { text: '🕶️ Nicolás Abadía [NVL 99]', cls: 'success' },
      { text: '   Estudiante de Ingeniería Informática en la UPNA.' },
      { text: '   Apasionado por las nuevas tecnologías, el desarrollo y el futuro.' },
    ],
    skills: () => [
      { text: '⚡ Stats del Personaje:', cls: 'highlight' },
      { text: '   ██████████░  HTML y CSS      (90%)' },
      { text: '   ████████░░░  Git             (75%)' },
      { text: '   ███████░░░░  JavaScript      (70%)' },
      { text: '   ██████░░░░░  Python          (60%)' },
      { text: '   █████░░░░░░  Java            (50%)' },
      { text: '   ████░░░░░░░  Bases de datos  (40%)' },
    ],
    proyectos: () => [
      { text: '💰 Golpes & Proyectos:', cls: 'highlight' },
      { text: '   🌴 CV Personal        — HTML, CSS, JS' },
      { text: '   🤖 Chatbot CLI        — Python, NLP' },
      { text: '   🎮 Juego Plataformas  — Java, Swing' },
      { text: '   📊 Dashboard Datos    — Python, Flask, JS' },
    ],
    formacion: () => [
      { text: '🎓 Misiones & Trayectoria:', cls: 'highlight' },
      { text: '   2023-Presente  Grado Ing. Informática (UPNA)' },
      { text: '   2024           Hackathon NavarTech' },
      { text: '   2025           Certificación Git & GitHub' },
      { text: '   2026           Prácticas en Empresa' },
    ],
    contacto: () => [
      { text: '📲 Canal iFruit:', cls: 'highlight' },
      { text: '   ✉️  tu.usuario@e.unavarra.es' },
      { text: '   💡 Usa el botón "Contactar (iFruit)" arriba.' },
    ],
    leonida: () => [
      { text: '🌴 Sector: Leonida / Pamplona (UPNA)', cls: 'success' },
      { text: '   Estado: Listo para desplegar código bajo luces de neón.' },
    ],
    edad: () => {
      const nacimiento = new Date(2004, 0, 1);
      const hoy = new Date();
      let edad = hoy.getFullYear() - nacimiento.getFullYear();
      const m = hoy.getMonth() - nacimiento.getMonth();
      if (m < 0 || (m === 0 && hoy.getDate() < nacimiento.getDate())) edad--;
      return [{ text: `🎂 Edad actual: ${edad} años.`, cls: 'success' }];
    },
    hobbies: () => [
      { text: '🎯 Aficiones:', cls: 'highlight' },
      { text: '   🎵 Synthwave & Música' },
      { text: '   🎮 Videojuegos' },
      { text: '   📚 Tecnología y desarrollo' },
      { text: '   🏃 Deporte' },
      { text: '   ☕ Café y código nocturno' },
    ],
    quote: () => {
      const quotes = [
        '"El único modo de hacer un gran trabajo es amar lo que haces." — Steve Jobs',
        '"Primero resuelve el problema. Luego escribe el código." — John Johnson',
        '"La mejor forma de predecir el futuro es inventarlo." — Alan Kay',
        '"Talk is cheap. Show me the code." — Linus Torvalds',
        '"git commit -m \\"Un día más en Vice City\\"" — Developer',
      ];
      const random = quotes[Math.floor(Math.random() * quotes.length)];
      return [{ text: `💬 ${random}`, cls: 'highlight' }];
    },
    fecha: () => {
      const now = new Date();
      const opciones = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit', second: '2-digit' };
      return [{ text: `📅 ${now.toLocaleDateString('es-ES', opciones)}`, cls: 'success' }];
    },
    wanted: () => {
      const next = wantedLevel >= 5 ? 5 : wantedLevel + 1;
      setWantedLevel(next);
      showToast(`★ NIVEL DE BÚSQUEDA: ${next}/5`);
      return [{ text: `🚓 Nivel de búsqueda aumentado a ${'★'.repeat(next)}${'☆'.repeat(5 - next)}`, cls: 'highlight' }];
    },
    aezakmi: () => {
      setWantedLevel(0);
      showToast('🕶️ TRUCO ACTIVADO: SIN BÚSQUEDA');
      return [{ text: '🕶️ Truco AEZAKMI activado: estrellas de búsqueda eliminadas.', cls: 'success' }];
    },
    hesoyam: () => {
      addCash(250000);
      showToast('💵 TRUCO ACTIVADO: +$250,000');
      return [{ text: `💵 Truco HESOYAM activado: +$250,000 (Total: ${formatCash(cash)})`, cls: 'success' }];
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
    prompt.textContent = 'vice@leonida:~$';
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
        addLine('🌴 Desconectado de ViceNet. Recarga la página para volver.', 'success');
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
