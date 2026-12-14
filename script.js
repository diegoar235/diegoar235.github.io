// ================= BILINGUAL TRANSLATIONS (EN / ES) =================
const TRANSLATIONS = {
  en: {
    "meta.title": "Diego Díaz — Robotics Software & Systems Engineer",
    "nav.projects": "Projects",
    "nav.skills": "Tech Stack",
    "nav.experience": "Experience",
    "nav.education": "Education",
    "nav.contact": "Contact",
    "nav.cv": "CV (PDF)",

    "hero.status": "Open to Remote Roles · Bariloche, Argentina (UTC-3)",
    "hero.subtitle": "Systems Engineer — Robotics Software, Simulation & Embedded Systems",
    "hero.summary":
      "Electromechanical Engineer and Aerospace Systems Specialist with <strong>15+ years</strong> integrating mission-critical hardware and software systems at <strong>INVAP S.E.</strong> Focused on robotics software engineering (<strong>ROS 2, C/C++, Python</strong>), physics simulation, embedded firmware (<strong>STM32, FreeRTOS</strong>), and automated hardware-in-the-loop (<strong>EGSE/HIL</strong>) architectures.",
    "hero.ctaProjects": "Explore Projects",
    "hero.ctaCv": "Download CV (PDF)",

    "projects.eyebrow": "01 / Portfolio",
    "projects.heading": "Selected Robotics & Software Projects",
    "projects.lead":
      "End-to-end builds combining embedded firmware, ROS 2 architectures, simulation, computer vision, and engineering software. Click any gallery image to expand.",

    "common.viewRepo": "View Repository ↗",
    "common.watchDemo": "Watch Demo ↗",
    "common.githubProfile": "GitHub Profile ↗",

    "p1.thumbArch": "Architecture",
    "p1.meta": "Featured · Manipulation & Firmware",
    "p1.title": "6-DOF Robotic Manipulator (ROS 2 / STM32)",
    "p1.desc":
      "Full hardware-to-software robotic arm architecture bridging high-level motion planning in ROS 2 with deterministic closed-loop motor control on dual STM32 microcontrollers.",
    "p1.b1":
      "Custom C/C++ firmware on STM32 with ~100 Hz closed-loop quadrature encoder feedback and differential wrist kinematics.",
    "p1.b2":
      "ROS 2 Humble & micro-ROS trajectory bridge integrated with URDF modeling and MoveIt 2.",
    "p1.b3":
      "Custom inverse kinematics and trajectory planning nodes implemented with Pinocchio in Python/C++.",

    "p2.meta": "Sim-to-Real · Reinforcement Learning",
    "p2.title": "Self-Balancing Two-Wheeled Robot (RL & FreeRTOS)",
    "p2.desc":
      "Sim-to-real control pipeline combining GPU-accelerated reinforcement learning training in NVIDIA Isaac with real-time embedded execution on a microcontroller.",
    "p2.b1":
      "Trained Proximal Policy Optimization (PPO) policies in PyTorch using NVIDIA Isaac Gym / Isaac Sim with domain randomization.",
    "p2.b2":
      "Implemented real-time embedded control loop on STM32G4 running FreeRTOS with MPU-6050 IMU and wheel quadrature encoders.",
    "p2.b3":
      "Added ESP32 wireless telemetry and teleoperation bridge for live tuning and evaluation.",

    "p3.thumbVision": "Vision Pipeline",
    "p3.meta": "Perception · Teleoperation",
    "p3.title": "Remote Industrial Arm Control & 3D Vision Pipeline",
    "p3.desc":
      "Networked teleoperation and perception proof-of-concept for controlling an industrial 6-axis manipulator remotely using ROS 2 and camera-based pose estimation.",
    "p3.b1":
      "Prototyped remote control of a 6-axis Dobot CR5 arm and gripper via Raspberry Pi, TCP/IP socket API, and ROS 2 over VPN.",
    "p3.b2":
      "Built object detection and pose estimation pipelines combining OpenCV, ArUco fiducial markers, and YOLOv8.",
    "p3.b3":
      "Generated hybrid synthetic and real image datasets to validate detection robustness under varying lighting.",

    "p4.meta": "Systems Engineering Software · Tooling",
    "p4.title": "Hardware Topology & Cable-Harness Inspector (EGSE)",
    "p4.desc":
      "Containerized engineering web application designed to visualize and audit complex test bench architectures, instrumentation racks, and harness connectivity.",
    "p4.b1":
      "Interactive graph interface built with React Flow and a Python FastAPI backend deployed via Docker Compose.",
    "p4.b2":
      "Models PXI/PCI chassis slots, panel connectors, and wire harnesses aligned with MBSE / SysML documentation.",
    "p4.b3":
      "Automated BOM consolidation and component lookup workflows using Python (pandas, openpyxl).",

    "skills.eyebrow": "02 / Capabilities",
    "skills.heading": "Technical Stack",
    "skills.lang": "Languages",
    "skills.robotics": "Robotics & Simulation",
    "skills.embedded": "Embedded & Protocols",
    "skills.vision": "Computer Vision",
    "skills.software": "Software & Systems Engineering",

    "exp.eyebrow": "03 / Background",
    "exp.heading": "Professional Experience",
    "exp.lead":
      "15+ years delivering complex hardware-software systems in aerospace, test engineering, and university teaching.",

    "exp.e1.date": "2026 – Present",
    "exp.e1.role": "Lead Engineer, Hardware & Software for EGSE",
    "exp.e1.b1":
      "Lead architecture, design, and manufacturing of hardware and software for satellite Electrical Ground Support Equipment (EGSE) and HIL test benches.",
    "exp.e1.b2":
      "Applied MBSE (SysML) methodologies and built containerized internal engineering tools (Python, FastAPI, React Flow, Docker) to model PXI/PCI subracks, slots, connectors, and harnesses.",
    "exp.e1.b3":
      "Automated engineering spreadsheets, BOM consolidations, and component database lookups in Python.",

    "exp.e2.date": "Present",
    "exp.e2.role": "Teaching Assistant (JTP), Programming I (C) & Robotics Club",
    "exp.e2.b1":
      "Teach undergraduate C programming labs, develop lab exercises and exams, and evaluate algorithms, memory management, pointers, and data structures.",
    "exp.e2.b2":
      "Co-organizer and instructor for the Bariloche Robotics Club and Applied Robotics Workshop.",

    "exp.e3.role": "Avionics Systems Engineer & AIT Manager (Space Division)",
    "exp.e3.b1":
      "Owned the engineering (SG1) and qualification (EQM) models of in-house avionics units, coordinating mechanical, electronics, and embedded software interfaces in a Concurrent Engineering environment.",
    "exp.e3.b2":
      "Served as AIT Manager for a geostationary New Space satellite mission, leading functional test campaigns, subsystem integration, and requirements traceability.",

    "exp.e4.role": "Systems Engineering, Process Coordination & Thermal Control",
    "exp.e4.b1":
      "Coordinated non-conventional HVAC engineering for nuclear reactor and nuclear medicine facilities (Process Division, 2019–2021).",
    "exp.e4.b2":
      "Progressed from Thermal Analyst to Thermal Hardware AIT Manager and System-Level Space AIT Manager across GEO/LEO satellite programs (2009–2019).",
    "exp.e4.b3":
      "Built physics-based thermal models and simulations in Thermal Desktop to drive spacecraft thermal design and led the qualification of thermal integration processes.",

    "edu.eyebrow": "04 / Credentials",
    "edu.heading": "Education & Languages",
    "edu.d1.title": "Specialization in Aerospace Industry and Systems",
    "edu.d1.inst": "School of Engineering, University of Buenos Aires (FIUBA)",
    "edu.d3.title": "Electromechanical Engineer",
    "edu.d3.inst": "National University of La Pampa (UNLPam)",
    "edu.langLabel": "Languages:",
    "edu.langEs": "Spanish (Native)",
    "edu.langEn": "English (Technical / Professional Working Proficiency)",

    "contact.eyebrow": "05 / Get in Touch",
    "contact.heading": "Let’s build something reliable.",
    "contact.lead":
      "Available for remote robotics software, simulation, HIL/test automation, and embedded systems engineering roles.",
    "contact.linkedin": "LinkedIn Profile",
    "footer.hosted": "Hosted on GitHub Pages"
  },

  es: {
    "meta.title": "Diego Díaz — Ingeniero de Software de Robótica y Sistemas",
    "nav.projects": "Proyectos",
    "nav.skills": "Stack Técnico",
    "nav.experience": "Experiencia",
    "nav.education": "Educación",
    "nav.contact": "Contacto",
    "nav.cv": "CV (PDF)",

    "hero.status": "Disponible para trabajo remoto · Bariloche, Argentina (UTC-3)",
    "hero.subtitle": "Ingeniero de Sistemas — Software de Robótica, Simulación y Sistemas Embebidos",
    "hero.summary":
      "Ingeniero Electromecánico y Especialista en Sistemas Aeroespaciales con más de <strong>15 años</strong> integrando sistemas complejos de hardware y software de misión crítica en <strong>INVAP S.E.</strong> Enfocado en desarrollo de software para robótica (<strong>ROS 2, C/C++, Python</strong>), simulación física, firmware embebido (<strong>STM32, FreeRTOS</strong>) y arquitecturas automatizadas hardware-in-the-loop (<strong>EGSE/HIL</strong>).",
    "hero.ctaProjects": "Ver Proyectos",
    "hero.ctaCv": "Descargar CV (PDF)",

    "projects.eyebrow": "01 / Portafolio",
    "projects.heading": "Proyectos Destacados de Robótica y Software",
    "projects.lead":
      "Desarrollos integrales que combinan firmware embebido, arquitecturas ROS 2, simulación, visión por computadora y software de ingeniería. Hacé clic en cualquier imagen para ampliarla.",

    "common.viewRepo": "Ver Repositorio ↗",
    "common.watchDemo": "Ver Demo ↗",
    "common.githubProfile": "Perfil de GitHub ↗",

    "p1.thumbArch": "Arquitectura",
    "p1.meta": "Destacado · Manipulación y Firmware",
    "p1.title": "Manipulador Robótico de 6 Ejes (ROS 2 / STM32)",
    "p1.desc":
      "Arquitectura completa hardware/software que conecta planificación de movimiento de alto nivel en ROS 2 con control determinista en lazo cerrado sobre dos microcontroladores STM32.",
    "p1.b1":
      "Firmware propio en C/C++ sobre STM32 con lazo cerrado por encoders en cuadratura (~100 Hz) y cinemática de muñeca diferencial.",
    "p1.b2":
      "Puente de trayectorias con ROS 2 Humble y micro-ROS integrado con modelado URDF y MoveIt 2.",
    "p1.b3":
      "Nodos propios de cinemática inversa y planificación de trayectorias implementados con Pinocchio en Python/C++.",

    "p2.meta": "Sim-to-Real · Aprendizaje por Refuerzo",
    "p2.title": "Robot Auto-Balanceado de Dos Ruedas (RL y FreeRTOS)",
    "p2.desc":
      "Flujo sim-to-real que combina entrenamiento acelerado por GPU con aprendizaje por refuerzo en NVIDIA Isaac y ejecución embebida en tiempo real sobre microcontrolador.",
    "p2.b1":
      "Entrenamiento de políticas PPO en PyTorch usando NVIDIA Isaac Gym / Isaac Sim con domain randomization.",
    "p2.b2":
      "Implementación de lazo de control embebido en tiempo real sobre STM32G4 con FreeRTOS, IMU MPU-6050 y encoders en cuadratura.",
    "p2.b3":
      "Puente inalámbrico de telemetría y teleoperación vía ESP32 para ajuste y evaluación en vivo.",

    "p3.thumbVision": "Pipeline de Visión",
    "p3.meta": "Percepción · Teleoperación",
    "p3.title": "Control Remoto de Brazo Industrial y Visión 3D",
    "p3.desc":
      "Prueba de concepto de teleoperación en red y percepción para controlar de forma remota un manipulador industrial de 6 ejes usando ROS 2 y estimación de pose por cámara.",
    "p3.b1":
      "Prototipo de control remoto de un brazo Dobot CR5 de 6 ejes y pinza vía Raspberry Pi, API de sockets TCP/IP y ROS 2 sobre VPN.",
    "p3.b2":
      "Pipelines de detección de objetos y estimación de pose combinando OpenCV, marcadores fiduciales ArUco y YOLOv8.",
    "p3.b3":
      "Generación de datasets híbridos (sintéticos y reales) para validar robustez de detección bajo distintas condiciones de iluminación.",

    "p4.meta": "Software de Ingeniería de Sistemas · Herramientas",
    "p4.title": "Inspector Web de Topología de Hardware y Arneses (EGSE)",
    "p4.desc":
      "Aplicación web contenerizada diseñada para visualizar y auditar arquitecturas complejas de bancos de prueba, subracks de instrumentación y conectividad de cableado.",
    "p4.b1":
      "Interfaz interactiva de grafos desarrollada con React Flow y backend en Python FastAPI desplegado con Docker Compose.",
    "p4.b2":
      "Modelado de chasis PXI/PCI, ranuras, conectores de panel y arneses alineado con documentación MBSE / SysML.",
    "p4.b3":
      "Automatización de consolidación de listas de materiales (BOM) y consultas de componentes en Python (pandas, openpyxl).",

    "skills.eyebrow": "02 / Capacidades",
    "skills.heading": "Stack Técnico",
    "skills.lang": "Lenguajes",
    "skills.robotics": "Robótica y Simulación",
    "skills.embedded": "Embebidos y Protocolos",
    "skills.vision": "Visión por Computadora",
    "skills.software": "Software e Ingeniería de Sistemas",

    "exp.eyebrow": "03 / Trayectoria",
    "exp.heading": "Experiencia Profesional",
    "exp.lead":
      "Más de 15 años desarrollando e integrando sistemas complejos de hardware y software en el sector aeroespacial, bancos de prueba y docencia universitaria.",

    "exp.e1.date": "2026 – Presente",
    "exp.e1.role": "Responsable de Hardware y Software para Equipos de Soporte en Tierra (EGSE)",
    "exp.e1.b1":
      "Liderazgo en arquitectura, diseño y fabricación de hardware y software para bancos de prueba satelitales (EGSE) y entornos HIL.",
    "exp.e1.b2":
      "Aplicación de metodologías MBSE (SysML) y desarrollo de herramientas internas contenerizadas (Python, FastAPI, React Flow, Docker) para modelar subracks PXI/PCI, ranuras, conectores y arneses.",
    "exp.e1.b3":
      "Automatización de planillas de ingeniería, consolidación de BOMs y consulta de bases de datos de componentes en Python.",

    "exp.e2.date": "Presente",
    "exp.e2.role": "Jefe de Trabajos Prácticos (JTP), Programación I (C) y Club de Robótica",
    "exp.e2.b1":
      "Dictado de clases prácticas de programación en C a nivel universitario, desarrollo de guías y exámenes, y evaluación de algoritmos, gestión de memoria, punteros y estructuras de datos.",
    "exp.e2.b2":
      "Co-coordinador y docente del Club de Robótica de Bariloche y del Taller de Robótica Aplicada.",

    "exp.e3.role": "Ingeniero de Sistemas de Aviónica y AIT Manager (Gerencia Espacial)",
    "exp.e3.b1":
      "Responsable de los modelos de ingeniería (SG1) y calificación (EQM) de unidades electrónicas in-house, coordinando interfaces mecánicas, electrónicas y de software embebido en entornos de Ingeniería Concurrente.",
    "exp.e3.b2":
      "AIT Manager para misión satelital geoestacionaria orientada a New Space, liderando campañas de ensayos funcionales, integración de subsistemas y trazabilidad de requisitos.",

    "exp.e4.role": "Ingeniería de Sistemas, Coordinación de Procesos y Control Térmico",
    "exp.e4.b1":
      "Coordinación de ingeniería en ventilación no convencional para reactores nucleares y centros de medicina nuclear (División de Procesos, 2019–2021).",
    "exp.e4.b2":
      "Evolución desde Analista Térmico hasta AIT Manager de hardware térmico y AIT Manager de sistemas espaciales en misiones GEO/LEO (2009–2019).",
    "exp.e4.b3":
      "Modelado físico y simulaciones en Thermal Desktop para diseño térmico satelital y liderazgo en la calificación de procesos de integración térmica.",

    "edu.eyebrow": "04 / Formación",
    "edu.heading": "Educación e Idiomas",
    "edu.d1.title": "Especialización en Industria y Sistemas Aeroespaciales",
    "edu.d1.inst": "Facultad de Ingeniería, Universidad de Buenos Aires (FIUBA)",
    "edu.d3.title": "Ingeniero Electromecánico",
    "edu.d3.inst": "Universidad Nacional de La Pampa (UNLPam)",
    "edu.langLabel": "Idiomas:",
    "edu.langEs": "Español (Nativo)",
    "edu.langEn": "Inglés (Técnico / Nivel profesional de trabajo)",

    "contact.eyebrow": "05 / Contacto",
    "contact.heading": "Construyamos sistemas confiables.",
    "contact.lead":
      "Disponible para puestos remotos de software de robótica, simulación, automatización de pruebas HIL y sistemas embebidos.",
    "contact.linkedin": "Perfil de LinkedIn",
    "footer.hosted": "Alojado en GitHub Pages"
  }
};

let currentLang = "en";

function setLanguage(lang, updateUrl = false) {
  const dict = TRANSLATIONS[lang] || TRANSLATIONS.en;
  currentLang = lang in TRANSLATIONS ? lang : "en";

  document.documentElement.lang = currentLang;
  document.title = dict["meta.title"] || document.title;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key] !== undefined) {
      el.textContent = dict[key];
    }
  });

  document.querySelectorAll("[data-i18n-html]").forEach((el) => {
    const key = el.getAttribute("data-i18n-html");
    if (dict[key] !== undefined) {
      el.innerHTML = dict[key];
    }
  });

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    const isActive = btn.getAttribute("data-lang") === currentLang;
    btn.classList.toggle("active", isActive);
    btn.setAttribute("aria-pressed", String(isActive));
  });

  try {
    localStorage.setItem("portfolio_lang", currentLang);
  } catch (_) {}

  if (updateUrl && window.history && window.history.replaceState) {
    const url = new URL(window.location.href);
    url.searchParams.set("lang", currentLang);
    window.history.replaceState({}, "", url.toString());
  }
}

function initLanguage() {
  const params = new URLSearchParams(window.location.search);
  const urlLang = params.get("lang");
  let savedLang = null;
  try {
    savedLang = localStorage.getItem("portfolio_lang");
  } catch (_) {}

  if (urlLang === "en" || urlLang === "es") {
    setLanguage(urlLang, false);
  } else if (savedLang === "en" || savedLang === "es") {
    setLanguage(savedLang, false);
  } else {
    setLanguage("en", false);
  }

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetLang = btn.getAttribute("data-lang");
      setLanguage(targetLang, true);
    });
  });
}

initLanguage();

// ================= MOBILE MENU TOGGLE =================
const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");

if (navToggle && navLinks) {
  navToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });
}

// ================= IMAGE LIGHTBOX MODAL =================
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const lightboxCaption = document.getElementById("lightbox-caption");
const lightboxClose = document.querySelector(".lightbox-close");

function openLightbox(src, caption) {
  if (!lightbox || !lightboxImg) return;
  lightboxImg.src = src;
  lightboxImg.alt = caption || "Project preview";
  if (lightboxCaption) lightboxCaption.textContent = caption || "";
  lightbox.classList.add("open");
  lightbox.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeLightbox() {
  if (!lightbox) return;
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

document.querySelectorAll(".zoomable").forEach((img) => {
  img.addEventListener("click", () => openLightbox(img.src, img.alt));
});

document.querySelectorAll(".thumb-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const src = btn.getAttribute("data-lightbox");
    const caption =
      btn.getAttribute(`data-caption-${currentLang}`) ||
      btn.getAttribute("data-caption-en") ||
      "";
    if (src) openLightbox(src, caption);
  });
});

if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
if (lightbox) {
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });
}

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeLightbox();
});

// ================= FOOTER YEAR =================
const yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.textContent = String(new Date().getFullYear());
}
