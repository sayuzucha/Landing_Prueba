import { useState, useEffect, useRef } from "react";

const useInView = (threshold = 0.15) => {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, visible];
};

const Fade = ({ children, delay = 0, className = "" }) => {
  const [ref, visible] = useInView();
  return (
    <div ref={ref} className={className} style={{ opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(28px)", transition: `opacity 0.65s ease ${delay}s, transform 0.65s ease ${delay}s` }}>
      {children}
    </div>
  );
};

const SlideLeft = ({ children, delay = 0 }) => {
  const [ref, visible] = useInView();
  return (
    <div ref={ref} style={{ opacity: visible ? 1 : 0, transform: visible ? "translateX(0)" : "translateX(-40px)", transition: `opacity 0.7s ease ${delay}s, transform 0.7s ease ${delay}s` }}>
      {children}
    </div>
  );
};

const SlideRight = ({ children, delay = 0 }) => {
  const [ref, visible] = useInView();
  return (
    <div ref={ref} style={{ opacity: visible ? 1 : 0, transform: visible ? "translateX(0)" : "translateX(40px)", transition: `opacity 0.7s ease ${delay}s, transform 0.7s ease ${delay}s` }}>
      {children}
    </div>
  );
};

const ScaleIn = ({ children, delay = 0 }) => {
  const [ref, visible] = useInView();
  return (
    <div ref={ref} style={{ opacity: visible ? 1 : 0, transform: visible ? "scale(1)" : "scale(0.92)", transition: `opacity 0.6s ease ${delay}s, transform 0.6s ease ${delay}s` }}>
      {children}
    </div>
  );
};

const NAV_LINKS = [["Problema","problema"],["Objetivos","objetivos"],["Tecnología","tecnologia"],["Precios","precios"],["Alcances","alcances"],["Nosotros","nosotros"]];

const PROBLEMS = [
  { icon: "🗺️", title: "Sin acceso veterinario", text: "Comunidades rurales sin cobertura frecuente de salud animal." },
  { icon: "⏰", title: "Detección tardía", text: "Las enfermedades se identifican en etapas avanzadas, aumentando mortalidad y pérdidas." },
  { icon: "📉", title: "Sin datos históricos", text: "No existe registro productivo que permita detectar caídas anómalas de rendimiento." },
  { icon: "📵", title: "Herramientas inaccesibles", text: "Las plataformas existentes requieren sensores costosos o conexión estable." },
];

const STEPS = [
  { n: "01", title: "Registras síntomas y observaciones", text: "Seleccionas síntomas en la app y escribes libremente lo que ves — 'la vaca se ve aislada y no come desde ayer'.", chip: "Sin sensores · Funciona offline" },
  { n: "02", title: "El NLP procesa tu texto", text: "spaCy y DistilBETO extraen síntomas, entidades clínicas y nivel de severidad de tu descripción en español.", chip: "NLP en español · Sin API externa" },
  { n: "03", title: "Random Forest predice la enfermedad", text: "El modelo clasifica la enfermedad probable con porcentaje de confianza y determina la severidad: Leve, Moderada o Alta.", chip: "Random Forest · CatBoost" },
  { n: "04", title: "Isolation Forest detecta anomalías", text: "Analiza el historial productivo: si detecta caída anómala en leche o alimento, dispara alerta anticipada.", chip: "Detección temprana · Series de tiempo" },
  { n: "05", title: "Recibes la alerta y la recomendación", text: "La app muestra el diagnóstico preliminar con código de color y, en casos graves, notifica al veterinario asignado.", chip: "Alertas push · Roles diferenciados" },
];

const MODULES = [
  { tag: "Clasificación", color: "#1e40af", bg: "#dbeafe", algo: "Random Forest · CatBoost", desc: "Predice enfermedad probable y severidad a partir de síntomas numéricos más features del NLP." },
  { tag: "NLP", color: "#5b21b6", bg: "#ede9fe", algo: "spaCy · DistilBETO · TinyBERT", desc: "Procesa texto libre en español. Extrae síntomas, entidades clínicas y severidad implícita." },
  { tag: "Anomalías", color: "#92400e", bg: "#fef3c7", algo: "Isolation Forest · Media móvil", desc: "Detecta caídas atípicas en producción de leche o consumo de alimento antes de síntomas visibles." },
  { tag: "Perfiles", color: "#065f46", bg: "#d1fae5", algo: "K-Means · DBSCAN", desc: "Agrupa animales con patrones similares para personalizar recomendaciones por hato." },
];

const PLANS = [
  { name: "Gratuito", price: "$0", period: "/mes", desc: "Para el ganadero que empieza. Sin tarjeta.", features: ["Hasta 5 animales", "Predicción ML básica", "Registro de síntomas"], featured: false },
  { name: "Básico", price: "$149", period: "MXN/mes", desc: "Hato mediano con alertas automáticas.", features: ["Hato ilimitado", "Alertas push", "Historial 6 meses"], featured: false },
  { name: "Pro", price: "$349", period: "MXN/mes", desc: "Dashboard veterinario, NLP y reportes.", features: ["Todo Básico incluido", "NLP texto libre", "Reportes PDF/CSV"], featured: true },
  { name: "Cooperativa", price: "$1,200", period: "MXN/mes", desc: "Múltiples ranchos y supervisor regional.", features: ["Hasta 20 usuarios", "Mapa de incidencia", "Supervisor regional"], featured: false },
];

const CANVAS = [
  { label: "Segmentos", items: "Pequeños ganaderos rurales de Chiapas · Cooperativas pecuarias · Veterinarios rurales independientes" },
  { label: "Propuesta de valor", items: "Diagnóstico preliminar sin sensores · App Android offline · NLP en español · Alertas tempranas por nivel de severidad" },
  { label: "Canales", items: "App Android (Play Store) · Grupos WhatsApp de productores rurales" },
  { label: "Recursos clave", items: "Modelos ML entrenados (Random Forest, CatBoost, Isolation Forest) · NLP en español · Dataset veterinario curado · Equipo de desarrollo" },
  { label: "Socios estratégicos", items: "Veterinarios locales de Chiapas (validación del modelo) · Cooperativas ganaderas regionales (piloto del MVP)" },
  { label: "Estructura de costos", items: "Desarrollo de software · Infraestructura cloud · Recolección y etiquetado de dataset" },
];

const TEAM = [
  { initials: "SZ", name: "Sayuri Zuñiga", role: "Fullstack · Líder del proyecto", skills: ["React", "Node.js", "Gestión", "ML"] },
  { initials: "JT", name: "Jared Torres Morga", role: "Fullstack · Especialista en Frontend", skills: ["React", "CSS", "UI/UX", "Vite"] },
  { initials: "CR", name: "Carlos Ramos", role: "Fullstack", skills: ["Node.js", "REST APIs", "Docker", "SQL"] },
];

export default function GANAJECLanding() {
  const [scrolled, setScrolled] = useState(false);
  const [activeStep, setActiveStep] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id) => {
    setMenuOpen(false);
    const el = document.getElementById(id);
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY - 64;
    window.scrollTo({ top, behavior: "smooth" });
  };

  useEffect(() => {
    const t = setInterval(() => setActiveStep(s => (s + 1) % STEPS.length), 3000);
    return () => clearInterval(t);
  }, []);

  // Lock body scroll when menu open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  const px = isMobile ? "20px" : "40px";
  const sectionPy = isMobile ? "52px" : "72px";

  return (
    <div style={{ fontFamily: "'Georgia', 'Times New Roman', serif", background: "#fafaf8", color: "#111", overflowX: "hidden" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300;0,9..144,600;0,9..144,700;1,9..144,400&family=DM+Sans:wght@300;400;500&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { scroll-behavior: smooth; }
        .ff-display { font-family: 'Fraunces', Georgia, serif; }
        .ff-body { font-family: 'DM Sans', system-ui, sans-serif; }
        .hover-lift { transition: transform 0.2s ease, box-shadow 0.2s ease; cursor: pointer; }
        .hover-lift:hover { transform: translateY(-3px); box-shadow: 0 12px 32px rgba(0,0,0,0.08); }
        .nav-link { font-family: 'DM Sans', sans-serif; font-size: 13px; color: #888; text-decoration: none; font-weight: 400; transition: color 0.2s; letter-spacing: 0.02em; }
        .nav-link:hover { color: #111; }
        .btn-p { font-family: 'DM Sans', sans-serif; font-size: 13px; font-weight: 500; background: #111; color: #fff; border: none; border-radius: 100px; padding: 11px 24px; cursor: pointer; letter-spacing: 0.01em; transition: background 0.2s, transform 0.15s; }
        .btn-p:hover { background: #333; transform: scale(1.02); }
        .btn-s { font-family: 'DM Sans', sans-serif; font-size: 13px; font-weight: 400; background: transparent; color: #111; border: 1px solid #d0d0d0; border-radius: 100px; padding: 11px 24px; cursor: pointer; letter-spacing: 0.01em; transition: border-color 0.2s, background 0.2s; }
        .btn-s:hover { border-color: #888; background: #f5f5f3; }
        .step-dot { width: 10px; height: 10px; border-radius: 50%; background: #ddd; transition: background 0.3s, transform 0.3s; cursor: pointer; border: none; }
        .step-dot.active { background: #111; transform: scale(1.3); }
        ::-webkit-scrollbar { width: 4px; } ::-webkit-scrollbar-thumb { background: #ccc; border-radius: 2px; }
        @keyframes floatBadge { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-4px); } }
        @keyframes counterUp { from { opacity: 0; transform: translateY(16px); } to { opacity: 1; transform: translateY(0); } }
        .hero-badge-anim { animation: floatBadge 3s ease-in-out infinite; }
        .stat-anim { animation: counterUp 0.6s ease forwards; }
        .canvas-card:hover { transform: translateY(-2px); box-shadow: 0 8px 24px rgba(0,0,0,0.06); transition: transform 0.2s ease, box-shadow 0.2s ease; }
        .plan-card-hover { transition: transform 0.2s ease, box-shadow 0.2s ease; }
        .plan-card-hover:hover { transform: translateY(-4px); box-shadow: 0 16px 40px rgba(0,0,0,0.1); }
        .team-card-hover { transition: transform 0.2s ease, box-shadow 0.2s ease; }
        .team-card-hover:hover { transform: translateY(-3px); box-shadow: 0 12px 32px rgba(0,0,0,0.07); }
        .step-row { transition: opacity 0.3s ease, transform 0.2s ease; }
        .step-row:hover { transform: translateX(4px); }
        .module-card { transition: transform 0.2s ease, box-shadow 0.2s ease; }
        .module-card:hover { transform: translateY(-4px) scale(1.01); box-shadow: 0 16px 40px rgba(0,0,0,0.08); }
        .nav-link-anim { position: relative; }
        .nav-link-anim::after { content: ''; position: absolute; bottom: -2px; left: 0; width: 0; height: 1px; background: #111; transition: width 0.25s ease; }
        .nav-link-anim:hover::after { width: 100%; }
        .oe-card { transition: transform 0.2s ease, box-shadow 0.2s ease; }
        .oe-card:hover { transform: translateY(-2px); box-shadow: 0 8px 20px rgba(0,0,0,0.06); }
        .alcance-row { transition: background 0.15s ease; }
        .alcance-row:hover { background: #f8f8f6; border-radius: 6px; }
        /* Mobile menu overlay */
        .mobile-menu {
          position: fixed; inset: 0; z-index: 200;
          background: #fafaf8;
          display: flex; flex-direction: column;
          padding: 0;
          transition: transform 0.3s ease, opacity 0.3s ease;
        }
        .mobile-menu.closed { transform: translateX(100%); opacity: 0; pointer-events: none; }
        .mobile-menu.open { transform: translateX(0); opacity: 1; }
        /* Responsive grid overrides */
        @media (max-width: 767px) {
          .alcances-grid { grid-template-columns: 1fr !important; }
          .steps-grid { grid-template-columns: 1fr !important; }
          .canvas-grid { grid-template-columns: 1fr 1fr !important; }
          .hero-stats { grid-template-columns: 1fr 1fr !important; gap: 20px !important; }
          .justif-grid { grid-template-columns: 1fr 1fr !important; }
          .materia-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>

      {/* MOBILE MENU OVERLAY */}
      <div className={`mobile-menu ${menuOpen ? "open" : "closed"}`}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 20px", height: 60, borderBottom: "1px solid #e8e8e4" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <div style={{ width: 28, height: 28, background: "#111", borderRadius: 7, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13 }}>🐄</div>
            <span className="ff-display" style={{ fontSize: 16, fontWeight: 600 }}>GANAJEC</span>
          </div>
          <button onClick={() => setMenuOpen(false)} style={{ background: "none", border: "none", cursor: "pointer", fontSize: 22, color: "#111", padding: 4 }}>✕</button>
        </div>
        <div style={{ flex: 1, overflowY: "auto", padding: "8px 20px 32px" }}>
          {NAV_LINKS.map(([label, id]) => (
            <a key={id} href="#" className="ff-body" onClick={e => { e.preventDefault(); scrollTo(id); }} style={{ display: "block", fontSize: 20, fontWeight: 400, color: "#111", padding: "16px 0", borderBottom: "1px solid #e8e8e4", textDecoration: "none" }}>
              {label}
            </a>
          ))}
          <div style={{ marginTop: 24 }}>
            <button className="btn-p" style={{ width: "100%", padding: "14px 24px", fontSize: 14 }} onClick={() => setMenuOpen(false)}>
              Solicitar demo →
            </button>
          </div>
        </div>
      </div>

      {/* NAV */}
      <nav style={{
        position: "sticky", top: 0, zIndex: 100,
        display: "flex", alignItems: "center", justifyContent: "space-between",
        padding: `0 ${px}`, height: 60,
        background: scrolled ? "rgba(250,250,248,0.92)" : "#fafaf8",
        backdropFilter: scrolled ? "blur(12px)" : "none",
        borderBottom: `1px solid ${scrolled ? "#e8e8e4" : "transparent"}`,
        transition: "all 0.3s ease",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 32, height: 32, background: "#111", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16 }}>🐄</div>
          <span className="ff-display" style={{ fontSize: 18, fontWeight: 600, letterSpacing: "-0.3px" }}>GANAJEC</span>
        </div>
        {/* Desktop nav */}
        {!isMobile && (
          <div style={{ display: "flex", gap: 28 }}>
            {NAV_LINKS.map(([label, id]) => (
              <a key={id} href="#" className="nav-link nav-link-anim" onClick={e => { e.preventDefault(); scrollTo(id); }}>{label}</a>
            ))}
          </div>
        )}
        {isMobile ? (
          <button onClick={() => setMenuOpen(true)} style={{ background: "none", border: "1px solid #e0e0e0", borderRadius: 8, cursor: "pointer", padding: "8px 10px", display: "flex", alignItems: "center", gap: 4, color: "#111" }}>
            <span style={{ fontSize: 18 }}>☰</span>
          </button>
        ) : (
          <button className="btn-p" style={{ padding: "9px 20px", fontSize: 12 }}>Solicitar demo →</button>
        )}
      </nav>

      {/* HERO */}
      <section style={{ padding: `${sectionPy} ${px} 64px`, textAlign: "center", borderBottom: "1px solid #e8e8e4", position: "relative" }}>
        <div style={{ position: "absolute", inset: 0, backgroundImage: "radial-gradient(circle at 50% 0%, #f0ede4 0%, transparent 60%)", pointerEvents: "none" }} />
        <Fade>
          <div className="ff-body hero-badge-anim" style={{ display: "inline-flex", alignItems: "center", gap: 6, background: "#f0ede4", border: "1px solid #ddd8cc", borderRadius: 100, padding: "5px 16px", fontSize: 11, fontWeight: 500, color: "#666", letterSpacing: "1px", marginBottom: 24, textTransform: "uppercase" }}>
            🧠 IA para salud animal
          </div>
        </Fade>
        <Fade delay={0.1}>
          <h1 className="ff-display" style={{ fontSize: isMobile ? "clamp(28px, 8vw, 40px)" : "clamp(36px, 5vw, 56px)", fontWeight: 700, lineHeight: 1.1, letterSpacing: "-1.5px", maxWidth: 680, margin: "0 auto 16px", color: "#111" }}>
            Detecta enfermedades bovinas{" "}
            <em style={{ fontStyle: "italic", fontWeight: 300, color: "#888" }}>antes de que sea tarde</em>
          </h1>
        </Fade>
        <Fade delay={0.2}>
          <p className="ff-body" style={{ fontSize: isMobile ? 14 : 16, color: "#666", lineHeight: 1.75, maxWidth: 480, margin: "0 auto 28px", fontWeight: 300 }}>
            Plataforma móvil que predice enfermedades en tu ganado mediante síntomas textuales y patrones productivos — sin sensores, sin veterinario de guardia.
          </p>
        </Fade>
        <Fade delay={0.3}>
          <div style={{ display: "flex", gap: 10, justifyContent: "center", flexWrap: "wrap", flexDirection: isMobile ? "column" : "row", alignItems: "center" }}>
            <button className="btn-p" style={isMobile ? { width: "100%", maxWidth: 320, padding: "13px 24px" } : {}}>Empezar gratis</button>
            <button className="btn-s" style={isMobile ? { width: "100%", maxWidth: 320, padding: "13px 24px" } : {}}>Ver cómo funciona</button>
          </div>
        </Fade>
        <Fade delay={0.45}>
          <div className="hero-stats" style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 24, marginTop: 48, paddingTop: 36, borderTop: "1px solid #e8e8e4" }}>
            {[["84%", "Precisión del modelo"], ["4", "Módulos IA"], ["0", "Sensores requeridos"], ["24/7", "Monitoreo offline"]].map(([n, l], i) => (
              <div key={l} className="stat-anim" style={{ textAlign: "center", animationDelay: `${0.5 + i * 0.1}s` }}>
                <div className="ff-display" style={{ fontSize: isMobile ? 24 : 30, fontWeight: 600, color: "#111", letterSpacing: "-1px" }}>{n}</div>
                <div className="ff-body" style={{ fontSize: isMobile ? 10 : 12, color: "#aaa", marginTop: 4, fontWeight: 400 }}>{l}</div>
              </div>
            ))}
          </div>
        </Fade>
      </section>

      {/* PROBLEMA */}
      <section id="problema" style={{ padding: `${sectionPy} ${px}`, borderBottom: "1px solid #e8e8e4" }}>
        <SlideLeft>
          <div className="ff-body" style={{ fontSize: 10, fontWeight: 500, letterSpacing: "2.5px", color: "#aaa", textTransform: "uppercase", marginBottom: 12 }}>El problema</div>
          <h2 className="ff-display" style={{ fontSize: isMobile ? 24 : 32, fontWeight: 600, letterSpacing: "-0.8px", marginBottom: 10 }}>El rezago veterinario en zonas rurales</h2>
          <p className="ff-body" style={{ fontSize: 14, color: "#666", lineHeight: 1.75, maxWidth: 500, marginBottom: 32, fontWeight: 300 }}>Los pequeños ganaderos de Chiapas detectan tarde las enfermedades bovinas. El costo, la distancia y la falta de herramientas generan pérdidas evitables.</p>
        </SlideLeft>
        <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "repeat(auto-fit, minmax(220px, 1fr))", gap: 12 }}>
          {PROBLEMS.map((p, i) => (
            <Fade key={p.title} delay={i * 0.1}>
              <div className="hover-lift" style={{ background: "#fff", border: "1px solid #e8e8e4", borderRadius: 16, padding: "20px 20px" }}>
                <div style={{ fontSize: 22, marginBottom: 10 }}>{p.icon}</div>
                <div className="ff-body" style={{ fontSize: 13, fontWeight: 500, color: "#111", marginBottom: 6 }}>{p.title}</div>
                <p className="ff-body" style={{ fontSize: 12, color: "#888", lineHeight: 1.6, fontWeight: 300 }}>{p.text}</p>
              </div>
            </Fade>
          ))}
        </div>
      </section>

      {/* JUSTIFICACIÓN */}
      <section id="justificacion" style={{ padding: `${sectionPy} ${px}`, borderBottom: "1px solid #e8e8e4", background: "#fff" }}>
        <SlideRight>
          <div className="ff-body" style={{ fontSize: 10, fontWeight: 500, letterSpacing: "2.5px", color: "#aaa", textTransform: "uppercase", marginBottom: 12 }}>Justificación</div>
          <h2 className="ff-display" style={{ fontSize: isMobile ? 24 : 32, fontWeight: 600, letterSpacing: "-0.8px", marginBottom: 10 }}>Por qué GANAJEC es necesario ahora</h2>
          <p className="ff-body" style={{ fontSize: 14, color: "#666", lineHeight: 1.75, maxWidth: 560, marginBottom: 32, fontWeight: 300 }}>
            Los datos oficiales confirman la urgencia. Chiapas concentra los peores indicadores de sanidad animal rural del país, y ninguna plataforma existente atiende este contexto específico.
          </p>
        </SlideRight>
        <div className="justif-grid" style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr 1fr" : "repeat(auto-fit, minmax(200px, 1fr))", gap: 12, marginBottom: 28 }}>
          {[
            { num: "+60%", desc: "de ganaderos rurales en Chiapas sin acceso a veterinario frecuente", src: "SENASICA 2023" },
            { num: "$12,000", desc: "MXN pérdida promedio por bovino muerto por enfermedad tardía", src: "SADER Chiapas" },
            { num: "72 hrs", desc: "tiempo promedio entre síntoma inicial y atención veterinaria en zona rural", src: "IICA México" },
            { num: "0", desc: "plataformas con NLP en español y modo offline para ganaderos en México", src: "Análisis de mercado" },
          ].map((s, i) => (
            <ScaleIn key={s.num} delay={i * 0.1}>
              <div style={{ background: "#fafaf8", border: "1px solid #e8e8e4", borderRadius: 16, padding: "18px 16px" }}>
                <div className="ff-display" style={{ fontSize: isMobile ? 22 : 28, fontWeight: 600, color: "#111", letterSpacing: "-1px", marginBottom: 8 }}>{s.num}</div>
                <p className="ff-body" style={{ fontSize: 12, color: "#555", lineHeight: 1.6, fontWeight: 300, marginBottom: 8 }}>{s.desc}</p>
                <span className="ff-body" style={{ fontSize: 10, color: "#bbb", fontWeight: 400 }}>Fuente: {s.src}</span>
              </div>
            </ScaleIn>
          ))}
        </div>
        <Fade delay={0.15}>
          <div style={{ background: "#fafaf8", border: "1px solid #e8e8e4", borderRadius: 16, padding: "20px 20px" }}>
            <div className="ff-body" style={{ fontSize: 10, fontWeight: 600, letterSpacing: "2px", color: "#aaa", textTransform: "uppercase", marginBottom: 12 }}>Por qué este proyecto integra las materias del cuatrimestre</div>
            <div className="materia-grid" style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "repeat(auto-fit, minmax(180px, 1fr))", gap: 16 }}>
              {[
                { mat: "Minería de Datos", just: "Random Forest, CatBoost, Isolation Forest, K-Means — clasificación, anomalías y clustering reales con dataset veterinario." },
                { mat: "SOA", just: "Arquitectura de microservicios con 10 servicios independientes documentados en Swagger/OpenAPI." },
                { mat: "Administración de Proyectos", just: "EDT, gestión de riesgos adversariales, modelo de negocio freemium y fases de MVP definidas." },
                { mat: "Seguridad", just: "RBAC, JWT, AES-256, TLS 1.3 y auditoría de accesos para protección de datos productivos." },
              ].map(m => (
                <div key={m.mat}>
                  <div className="ff-body" style={{ fontSize: 12, fontWeight: 500, color: "#111", marginBottom: 4 }}>{m.mat}</div>
                  <p className="ff-body" style={{ fontSize: 11, color: "#888", lineHeight: 1.6, fontWeight: 300 }}>{m.just}</p>
                </div>
              ))}
            </div>
          </div>
        </Fade>
      </section>

      {/* CÓMO FUNCIONA */}
      <section id="como-funciona" style={{ padding: `${sectionPy} ${px}`, borderBottom: "1px solid #e8e8e4", background: "#fff" }}>
        <Fade>
          <div className="ff-body" style={{ fontSize: 10, fontWeight: 500, letterSpacing: "2.5px", color: "#aaa", textTransform: "uppercase", marginBottom: 12 }}>Cómo funciona</div>
          <h2 className="ff-display" style={{ fontSize: isMobile ? 24 : 32, fontWeight: 600, letterSpacing: "-0.8px", marginBottom: 10 }}>Del campo al diagnóstico en segundos</h2>
          <p className="ff-body" style={{ fontSize: 14, color: "#666", lineHeight: 1.75, marginBottom: 36, fontWeight: 300 }}>El ganadero registra lo que ve. GANAJEC hace el resto.</p>
        </Fade>
        <div className="steps-grid" style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr", gap: isMobile ? 24 : 48, alignItems: "start" }}>
          <SlideLeft delay={0.1}>
            <div>
              {STEPS.map((s, i) => (
                <div
                  key={s.n}
                  className="step-row"
                  onClick={() => setActiveStep(i)}
                  style={{
                    display: "flex", gap: 18, padding: "16px 0",
                    borderBottom: i < STEPS.length - 1 ? "1px solid #f0f0ec" : "none",
                    cursor: "pointer",
                    opacity: activeStep === i ? 1 : 0.45,
                  }}
                >
                  <div className="ff-display" style={{ fontSize: 13, fontWeight: 600, color: "#bbb", width: 28, flexShrink: 0, paddingTop: 2 }}>{s.n}</div>
                  <div>
                    <div className="ff-body" style={{ fontSize: 13, fontWeight: 500, color: "#111", marginBottom: 4 }}>{s.title}</div>
                    <p className="ff-body" style={{ fontSize: 12, color: "#888", lineHeight: 1.6, fontWeight: 300 }}>{s.text}</p>
                  </div>
                </div>
              ))}
              <div style={{ display: "flex", gap: 8, marginTop: 18 }}>
                {STEPS.map((_, i) => (
                  <button key={i} className={`step-dot${activeStep === i ? " active" : ""}`} onClick={() => setActiveStep(i)} />
                ))}
              </div>
            </div>
          </SlideLeft>
          <SlideRight delay={0.15}>
            <div style={{ background: "#fafaf8", border: "1px solid #e8e8e4", borderRadius: 20, padding: 24, transition: "all 0.4s ease" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 18 }}>
                <div style={{ width: 34, height: 34, background: "#111", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <span style={{ color: "#fff", fontSize: 13, fontFamily: "DM Sans", fontWeight: 600 }}>{STEPS[activeStep].n}</span>
                </div>
                <div className="ff-body" style={{ fontSize: 13, fontWeight: 500, color: "#111" }}>{STEPS[activeStep].title}</div>
              </div>
              <p className="ff-body" style={{ fontSize: 13, color: "#666", lineHeight: 1.7, marginBottom: 14, fontWeight: 300 }}>{STEPS[activeStep].text}</p>
              <span style={{ display: "inline-block", background: "#f0ede4", borderRadius: 6, padding: "3px 10px", fontSize: 11, color: "#666", fontFamily: "DM Sans", fontWeight: 500 }}>{STEPS[activeStep].chip}</span>
            </div>
          </SlideRight>
        </div>
      </section>

      {/* TECNOLOGÍA */}
      <section id="tecnologia" style={{ padding: `${sectionPy} ${px}`, borderBottom: "1px solid #e8e8e4" }}>
        <Fade>
          <div className="ff-body" style={{ fontSize: 10, fontWeight: 500, letterSpacing: "2.5px", color: "#aaa", textTransform: "uppercase", marginBottom: 12 }}>Tecnología</div>
          <h2 className="ff-display" style={{ fontSize: isMobile ? 24 : 32, fontWeight: 600, letterSpacing: "-0.8px", marginBottom: 10 }}>Cuatro módulos de IA integrados</h2>
          <p className="ff-body" style={{ fontSize: 14, color: "#666", lineHeight: 1.75, marginBottom: 32, fontWeight: 300 }}>Todo corre localmente. Sin APIs externas. Sin costos por consulta.</p>
        </Fade>
        <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "repeat(auto-fit, minmax(240px, 1fr))", gap: 12 }}>
          {MODULES.map((m, i) => (
            <Fade key={m.tag} delay={i * 0.1}>
              <div className="module-card" style={{ background: "#fff", border: "1px solid #e8e8e4", borderRadius: 16, padding: "20px" }}>
                <span style={{ display: "inline-block", background: m.bg, color: m.color, fontSize: 10, fontWeight: 600, fontFamily: "DM Sans", letterSpacing: "1px", textTransform: "uppercase", borderRadius: 6, padding: "3px 10px", marginBottom: 10 }}>{m.tag}</span>
                <div className="ff-body" style={{ fontSize: 11, color: "#aaa", marginBottom: 8, fontWeight: 400 }}>{m.algo}</div>
                <p className="ff-body" style={{ fontSize: 12, color: "#555", lineHeight: 1.6, fontWeight: 300 }}>{m.desc}</p>
              </div>
            </Fade>
          ))}
        </div>
      </section>

      {/* PRECIOS */}
      <section id="precios" style={{ padding: `${sectionPy} ${px}`, borderBottom: "1px solid #e8e8e4", background: "#fff" }}>
        <SlideLeft>
          <div className="ff-body" style={{ fontSize: 10, fontWeight: 500, letterSpacing: "2.5px", color: "#aaa", textTransform: "uppercase", marginBottom: 12 }}>Modelo de negocio</div>
          <h2 className="ff-display" style={{ fontSize: isMobile ? 24 : 32, fontWeight: 600, letterSpacing: "-0.8px", marginBottom: 10 }}>Freemium pensado para el campo</h2>
          <p className="ff-body" style={{ fontSize: 14, color: "#666", lineHeight: 1.75, marginBottom: 32, fontWeight: 300, maxWidth: 480 }}>Acceso gratuito para eliminar la barrera de entrada. Planes escalables según tamaño del hato y la organización.</p>
        </SlideLeft>
        <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "repeat(auto-fit, minmax(200px, 1fr))", gap: 12, marginBottom: 36 }}>
          {PLANS.map((p, i) => (
            <Fade key={p.name} delay={i * 0.1}>
              <div className="plan-card-hover" style={{
                background: p.featured ? "#111" : "#fff",
                border: p.featured ? "1px solid #111" : "1px solid #e8e8e4",
                borderRadius: 18, padding: "22px 20px",
                position: "relative",
              }}>
                {p.featured && (
                  <div style={{ position: "absolute", top: -10, left: 16, background: "#f0c040", color: "#7a5c00", fontSize: 10, fontWeight: 600, fontFamily: "DM Sans", borderRadius: 100, padding: "3px 12px", letterSpacing: "0.5px" }}>Más popular</div>
                )}
                <div className="ff-body" style={{ fontSize: 13, fontWeight: 500, color: p.featured ? "#fff" : "#111", marginBottom: 4 }}>{p.name}</div>
                <div className="ff-display" style={{ fontSize: 26, fontWeight: 600, color: p.featured ? "#fff" : "#111", letterSpacing: "-0.5px", margin: "8px 0 2px" }}>
                  {p.price} <span className="ff-body" style={{ fontSize: 11, color: p.featured ? "#888" : "#aaa", fontWeight: 300 }}>{p.period}</span>
                </div>
                <p className="ff-body" style={{ fontSize: 11, color: p.featured ? "#888" : "#aaa", marginBottom: 14, lineHeight: 1.5, fontWeight: 300 }}>{p.desc}</p>
                <ul style={{ listStyle: "none" }}>
                  {p.features.map(f => (
                    <li key={f} style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 12, color: p.featured ? "#ccc" : "#555", fontFamily: "DM Sans", padding: "5px 0", borderBottom: `0.5px solid ${p.featured ? "#333" : "#f0f0ec"}` }}>
                      <span style={{ color: p.featured ? "#aaa" : "#bbb", fontSize: 14 }}>✓</span> {f}
                    </li>
                  ))}
                </ul>
              </div>
            </Fade>
          ))}
        </div>

        <Fade delay={0.1}>
          <div className="ff-body" style={{ fontSize: 10, fontWeight: 500, letterSpacing: "2.5px", color: "#aaa", textTransform: "uppercase", marginBottom: 14 }}>Canvas de valor</div>
          <div className="canvas-grid" style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "repeat(3, minmax(0, 1fr))", gap: 10 }}>
            {CANVAS.map((c, i) => (
              <Fade key={c.label} delay={i * 0.07}>
                <div className="canvas-card" style={{ background: "#fafaf8", border: "1px solid #e8e8e4", borderRadius: 12, padding: "14px" }}>
                  <div className="ff-body" style={{ fontSize: 9, fontWeight: 600, letterSpacing: "1.5px", color: "#aaa", textTransform: "uppercase", marginBottom: 8 }}>{c.label}</div>
                  <p className="ff-body" style={{ fontSize: 11, color: "#555", lineHeight: 1.7, fontWeight: 300 }}>{c.items}</p>
                </div>
              </Fade>
            ))}
          </div>
        </Fade>
      </section>

      {/* OBJETIVOS */}
      <section id="objetivos" style={{ padding: `${sectionPy} ${px}`, borderBottom: "1px solid #e8e8e4", background: "#fff" }}>
        <SlideLeft>
          <div className="ff-body" style={{ fontSize: 10, fontWeight: 500, letterSpacing: "2.5px", color: "#aaa", textTransform: "uppercase", marginBottom: 12 }}>Objetivos</div>
          <h2 className="ff-display" style={{ fontSize: isMobile ? 24 : 32, fontWeight: 600, letterSpacing: "-0.8px", marginBottom: 10 }}>Qué busca lograr GANAJEC</h2>
          <p className="ff-body" style={{ fontSize: 14, color: "#666", lineHeight: 1.75, maxWidth: 560, marginBottom: 32, fontWeight: 300 }}>
            Un objetivo general claro y objetivos específicos medibles que guían el desarrollo del sistema.
          </p>
        </SlideLeft>
        <ScaleIn delay={0.08}>
          <div style={{ background: "#111", borderRadius: 16, padding: isMobile ? "20px 20px" : "28px 32px", marginBottom: 18 }}>
            <div className="ff-body" style={{ fontSize: 10, fontWeight: 600, letterSpacing: "2px", color: "#555", textTransform: "uppercase", marginBottom: 10 }}>Objetivo general</div>
            <p className="ff-display" style={{ fontSize: isMobile ? 16 : 20, fontWeight: 300, color: "#fff", lineHeight: 1.6, fontStyle: "italic" }}>
              Desarrollar una plataforma móvil inteligente que permita a pequeños productores ganaderos registrar síntomas y datos productivos de su ganado bovino para recibir una predicción de enfermedad probable y nivel de severidad mediante Machine Learning y NLP, sin requerir sensores ni monitoreo veterinario continuo.
            </p>
          </div>
        </ScaleIn>
        <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "repeat(auto-fit, minmax(260px, 1fr))", gap: 10 }}>
          {[
            { n: "OE1", text: "Recolectar e integrar variables clínicas y productivas del ganadero sin requerir sensores automatizados." },
            { n: "OE2", text: "Implementar NLP con spaCy y DistilBETO para extraer síntomas, entidades y severidad desde texto libre en español." },
            { n: "OE3", text: "Desarrollar modelos de clasificación supervisada (Random Forest, CatBoost) para predecir la enfermedad probable con nivel de confianza." },
            { n: "OE4", text: "Implementar detección de anomalías productivas (Isolation Forest) que identifique caídas atípicas antes de síntomas evidentes." },
            { n: "OE5", text: "Diseñar una app móvil multiplataforma con roles diferenciados: Ganadero, Veterinario, Supervisor y Administrador." },
            { n: "OE6", text: "Validar el sistema como soporte predictivo preliminar, estableciendo claramente sus alcances ante usuarios y evaluadores." },
          ].map((o, i) => (
            <Fade key={o.n} delay={i * 0.08}>
              <div className="oe-card" style={{ background: "#fafaf8", border: "1px solid #e8e8e4", borderRadius: 14, padding: "16px 18px", display: "flex", gap: 12, alignItems: "flex-start" }}>
                <span className="ff-display" style={{ fontSize: 13, fontWeight: 600, color: "#ccc", flexShrink: 0, paddingTop: 2 }}>{o.n}</span>
                <p className="ff-body" style={{ fontSize: 12, color: "#555", lineHeight: 1.65, fontWeight: 300 }}>{o.text}</p>
              </div>
            </Fade>
          ))}
        </div>
      </section>

      {/* ALCANCES Y LIMITACIONES */}
      <section id="alcances" style={{ padding: `${sectionPy} ${px}`, borderBottom: "1px solid #e8e8e4" }}>
        <SlideRight>
          <div className="ff-body" style={{ fontSize: 10, fontWeight: 500, letterSpacing: "2.5px", color: "#aaa", textTransform: "uppercase", marginBottom: 12 }}>Alcances y limitaciones</div>
          <h2 className="ff-display" style={{ fontSize: isMobile ? 24 : 32, fontWeight: 600, letterSpacing: "-0.8px", marginBottom: 10 }}>Qué sí hace — y qué no pretende hacer</h2>
          <p className="ff-body" style={{ fontSize: 14, color: "#666", lineHeight: 1.75, maxWidth: 560, marginBottom: 32, fontWeight: 300 }}>
            La honestidad sobre las limitaciones no debilita el proyecto — lo hace defendible y confiable.
          </p>
        </SlideRight>
        <div className="alcances-grid" style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr", gap: 14 }}>
          <SlideLeft delay={0.05}>
            <div style={{ background: "#fff", border: "1px solid #e8e8e4", borderRadius: 16, padding: "24px 20px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 18 }}>
                <div style={{ width: 26, height: 26, background: "#f0faf0", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13 }}>✓</div>
                <div className="ff-body" style={{ fontSize: 13, fontWeight: 500, color: "#111" }}>Alcances — qué sí hace GANAJEC</div>
              </div>
              {[
                "Predice la enfermedad bovina probable con nivel de confianza a partir de síntomas registrados.",
                "Procesa observaciones en texto libre en español sin depender de APIs externas.",
                "Detecta anomalías productivas antes de que aparezcan síntomas clínicos visibles.",
                "Funciona en modo offline y sincroniza cuando hay conexión disponible.",
                "Genera alertas diferenciadas para ganadero, veterinario, supervisor y administrador.",
                "Provee soporte predictivo preliminar para orientar la toma de decisiones del ganadero.",
              ].map((a, i) => (
                <div key={i} className="alcance-row" style={{ display: "flex", gap: 10, padding: "9px 0", borderBottom: i < 5 ? "0.5px solid #f0f0ec" : "none" }}>
                  <span style={{ color: "#4ade80", fontSize: 13, flexShrink: 0 }}>→</span>
                  <p className="ff-body" style={{ fontSize: 12, color: "#555", lineHeight: 1.6, fontWeight: 300 }}>{a}</p>
                </div>
              ))}
            </div>
          </SlideLeft>
          <SlideRight delay={0.1}>
            <div style={{ background: "#fafaf8", border: "1px solid #e8e8e4", borderRadius: 16, padding: "24px 20px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 18 }}>
                <div style={{ width: 26, height: 26, background: "#fef2f2", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13 }}>✕</div>
                <div className="ff-body" style={{ fontSize: 13, fontWeight: 500, color: "#111" }}>Limitaciones — qué NO hace GANAJEC</div>
              </div>
              {[
                "No emite diagnósticos clínicos definitivos ni reemplaza la valoración de un médico veterinario certificado.",
                "No realiza análisis de laboratorio ni imágenes diagnósticas; requiere confirmación profesional en casos graves.",
                "No garantiza precisión del 100% — es un sistema de apoyo a la decisión, no un oráculo.",
                "No cubre todas las razas ni enfermedades bovinas; el modelo inicial abarca las más prevalentes en Chiapas.",
                "No funciona sin al menos un registro histórico previo para la detección de anomalías por serie de tiempo.",
                "No sustituye la capacitación veterinaria ni los protocolos oficiales de SENASICA.",
              ].map((l, i) => (
                <div key={i} className="alcance-row" style={{ display: "flex", gap: 10, padding: "9px 0", borderBottom: i < 5 ? "0.5px solid #ebebeb" : "none" }}>
                  <span style={{ color: "#f87171", fontSize: 13, flexShrink: 0 }}>→</span>
                  <p className="ff-body" style={{ fontSize: 12, color: "#888", lineHeight: 1.6, fontWeight: 300 }}>{l}</p>
                </div>
              ))}
            </div>
          </SlideRight>
        </div>
      </section>

      {/* QUIÉNES SOMOS */}
      <section id="nosotros" style={{ padding: `${sectionPy} ${px}`, borderBottom: "1px solid #e8e8e4" }}>
        <Fade>
          <div className="ff-body" style={{ fontSize: 10, fontWeight: 500, letterSpacing: "2.5px", color: "#aaa", textTransform: "uppercase", marginBottom: 12 }}>Quiénes somos</div>
          <h2 className="ff-display" style={{ fontSize: isMobile ? 24 : 32, fontWeight: 600, letterSpacing: "-0.8px", marginBottom: 10 }}>El equipo detrás de GANAJEC</h2>
          <p className="ff-body" style={{ fontSize: 14, color: "#666", lineHeight: 1.75, maxWidth: 540, marginBottom: 32, fontWeight: 300 }}>
            Somos estudiantes de Ingeniería en Software de 9.° cuatrimestre con un objetivo: Innovar nuevas soluciones para el sector agropecuario.
          </p>
        </Fade>
        <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "repeat(auto-fit, minmax(240px, 1fr))", gap: 12, marginBottom: 24 }}>
          {TEAM.map((t, i) => (
            <Fade key={t.name} delay={i * 0.12}>
              <div className="team-card-hover" style={{ background: "#fff", border: "1px solid #e8e8e4", borderRadius: 16, padding: "18px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 12 }}>
                  <div className="ff-display" style={{ width: 42, height: 42, borderRadius: "50%", background: "#f0ede4", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, fontWeight: 600, color: "#555", flexShrink: 0 }}>{t.initials}</div>
                  <div>
                    <div className="ff-body" style={{ fontSize: 13, fontWeight: 500, color: "#111" }}>{t.name}</div>
                    <div className="ff-body" style={{ fontSize: 11, color: "#aaa", fontWeight: 300 }}>{t.role}</div>
                  </div>
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 5 }}>
                  {t.skills.map(s => (
                    <span key={s} style={{ background: "#f5f5f3", borderRadius: 5, padding: "2px 8px", fontSize: 10, color: "#666", fontFamily: "DM Sans", fontWeight: 400 }}>{s}</span>
                  ))}
                </div>
              </div>
            </Fade>
          ))}
        </div>
        <ScaleIn delay={0.2}>
          <div style={{ background: "#111", borderRadius: 20, padding: isMobile ? "24px 20px" : "32px 36px", display: "flex", gap: 20, alignItems: "flex-start" }}>
            <div style={{ fontSize: isMobile ? 24 : 32, flexShrink: 0 }}>🎯</div>
            <div>
              <div className="ff-display" style={{ fontSize: isMobile ? 16 : 18, fontWeight: 600, color: "#fff", marginBottom: 8 }}>Nuestra misión</div>
              <p className="ff-body" style={{ fontSize: 13, color: "#888", lineHeight: 1.8, fontWeight: 300 }}>
                Democratizar el acceso al diagnóstico veterinario inteligente en comunidades rurales de México. GANAJEC no reemplaza al veterinario — lo potencia, dándole al ganadero una primera línea de alerta confiable, accesible desde cualquier smartphone, sin internet permanente y en su propio idioma.
              </p>
            </div>
          </div>
        </ScaleIn>
      </section>

      {/* FOOTER */}
      <footer style={{ padding: `20px ${px}`, display: "flex", alignItems: isMobile ? "flex-start" : "center", justifyContent: "space-between", borderTop: "1px solid #e8e8e4", flexDirection: isMobile ? "column" : "row", gap: isMobile ? 16 : 0 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <div style={{ width: 26, height: 26, background: "#111", borderRadius: 7, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13 }}>🐄</div>
          <span className="ff-display" style={{ fontSize: 14, fontWeight: 600 }}>GANAJEC</span>
        </div>
        <span className="ff-body" style={{ fontSize: 12, color: "#aaa", fontWeight: 300 }}>© 2026 · IDS 9.° Cuatrimestre · Chiapas, México</span>
        <div style={{ display: "flex", gap: 20 }}>
          {["Privacidad", "Contacto", "Demo"].map(l => (
            <a key={l} href="#" className="ff-body nav-link nav-link-anim" style={{ fontSize: 12 }}>{l}</a>
          ))}
        </div>
      </footer>
    </div>
  );
}