import { useMemo, useState } from "react";
import "./app.css";

const SECTIONS = [
  {
    id: "que-es",
    title: "¿Qué es la Gerencia de las TIC?",
    tag: "Concepto",
    content: [
      "La Gerencia de las TIC es la disciplina que dirige y gobierna el uso de la tecnología (infraestructura, software, datos y servicios) para que aporte valor a una organización.",
      "Su enfoque va más allá del soporte técnico: se centra en decisiones estratégicas, políticas, priorización de inversiones y medición de resultados."
    ],
    bullets: [
      "Alineación entre tecnología y objetivos institucionales.",
      "Decisiones basadas en evidencia: costos, beneficios y riesgos.",
      "Gestión de servicios con calidad, continuidad y seguridad."
    ],
    keywords: ["definición", "estrategia", "valor", "alineación"]
  },
  {
    id: "importancia",
    title: "¿Por qué es importante?",
    tag: "Valor",
    content: [
      "Porque permite que la tecnología deje de ser improvisación y se convierta en un activo controlado y medible.",
      "Ayuda a reducir costos ocultos, mejorar productividad, fortalecer seguridad y habilitar innovación."
    ],
    bullets: [
      "Reduce riesgos (fallas, incidentes, pérdida de datos).",
      "Optimiza inversión y prioriza proyectos con impacto.",
      "Mejora la experiencia del usuario y la calidad del servicio."
    ],
    keywords: ["importancia", "costos", "productividad", "innovación"]
  },
  {
    id: "diferencia",
    title: "Gerencia TIC vs. Soporte/Administración técnica",
    tag: "Comparación",
    content: [
      "El soporte técnico se enfoca en operar y resolver incidentes: configuraciones, usuarios, fallas, backups y redes.",
      "La gerencia TIC define prioridades, políticas, estándares, inversiones y métricas; también gobierna el portafolio y la arquitectura."
    ],
    bullets: [
      "Soporte: ejecuta y mantiene. Gerencia: prioriza y gobierna.",
      "Soporte: reacciona. Gerencia: planifica y previene.",
      "Soporte: tecnología. Gerencia: valor + riesgo + sostenibilidad."
    ],
    keywords: ["soporte", "administración", "priorización", "gobierno"]
  },
  {
    id: "funciones",
    title: "Funciones principales",
    tag: "Rol",
    content: [
      "Una gerencia TIC sólida integra planificación, organización, dirección y control, usando indicadores claros y rendición de cuentas."
    ],
    bullets: [
      "Planificación: hoja de ruta tecnológica, arquitectura y portafolio de proyectos.",
      "Organización: roles, procesos, proveedores, contratos y gobierno.",
      "Dirección: liderazgo, comunicación, gestión del cambio y adopción.",
      "Control: KPIs, auditoría, riesgos, seguridad y continuidad."
    ],
    keywords: ["planificación", "arquitectura", "kpi", "auditoría", "proveedores"]
  },
  {
    id: "gobierno",
    title: "Gobierno de TI y buenas prácticas",
    tag: "Marcos",
    content: [
      "Los marcos de referencia ayudan a ordenar procesos, mejorar control y facilitar auditorías. No se copian: se adaptan al contexto y madurez de la organización."
    ],
    bullets: [
      "COBIT: gobierno y control.",
      "ITIL: gestión de servicios.",
      "ISO/IEC 27001: seguridad de la información.",
      "ISO 20000: gestión de servicios TI.",
      "PMI / PRINCE2: gestión de proyectos."
    ],
    keywords: ["cobit", "itil", "iso 27001", "iso 20000", "proyectos"]
  },
  {
    id: "seguridad",
    title: "Seguridad y gestión de riesgos",
    tag: "Riesgo",
    content: [
      "La gerencia TIC gestiona riesgos tecnológicos e informacionales: amenazas, vulnerabilidades, impacto y controles.",
      "La seguridad no es solo tecnología: también es cultura, procesos, cumplimiento y mejora continua."
    ],
    bullets: [
      "Confidencialidad, Integridad y Disponibilidad (CIA).",
      "Gestión de incidentes y respuesta.",
      "Continuidad del negocio y recuperación (BCP/DRP).",
      "Control de accesos y mínimo privilegio."
    ],
    keywords: ["seguridad", "riesgo", "cia", "incidentes", "bcp", "drp"]
  },
  {
    id: "servicios",
    title: "Gestión de servicios y calidad",
    tag: "Operación",
    content: [
      "Los usuarios consumen servicios (correo, LMS, sistemas académicos, internet), no servidores. Por eso se gestiona con niveles de servicio."
    ],
    bullets: [
      "Catálogo de servicios: qué ofrece TIC y bajo qué condiciones.",
      "SLA/OLA: disponibilidad, tiempos de atención, satisfacción.",
      "Gestión de cambios: reducir fallas por modificaciones mal controladas."
    ],
    keywords: ["servicios", "sla", "ola", "catálogo", "cambios"]
  },
  {
    id: "competencias",
    title: "Competencias del gerente de TIC",
    tag: "Perfil",
    content: [
      "El gerente TIC combina visión técnica con liderazgo y gestión: traduce metas institucionales en iniciativas medibles."
    ],
    bullets: [
      "Técnicas: arquitectura, datos, cloud, integración, ciberseguridad.",
      "Gestión: presupuesto, portafolio, proveedores, indicadores, riesgos.",
      "Humanas: comunicación, negociación, liderazgo y gestión del cambio."
    ],
    keywords: ["perfil", "liderazgo", "presupuesto", "indicadores", "negociación"]
  },
  {
    id: "ejemplos",
    title: "Ejemplos de decisiones típicas",
    tag: "Casos",
    content: [
      "La gerencia TIC decide con criterios claros: impacto, urgencia, costo total, riesgo y capacidad de ejecución."
    ],
    bullets: [
      "Migrar a nube vs renovar servidores vs servicios administrados.",
      "Priorizar ciberseguridad vs ERP vs analítica vs modernización de sistemas.",
      "Definir políticas de respaldo y retención de datos.",
      "Seleccionar proveedores y administrar contratos (SLA)."
    ],
    keywords: ["decisiones", "nube", "proveedores", "contratos", "priorizar"]
  },
  {
    id: "cierre",
    title: "Cierre",
    tag: "Resumen",
    content: [
      "La Gerencia de las TIC convierte la tecnología en un activo estratégico: medible, seguro y alineado a objetivos. Su éxito se refleja en mejores servicios, menor riesgo y mayor capacidad de innovación."
    ],
    bullets: [
      "Alineación estratégica",
      "Gestión de servicios",
      "Seguridad y riesgos",
      "Mejora continua con métricas"
    ],
    keywords: ["resumen", "alineación", "mejora continua", "métricas"]
  }
];

export default function App() {
  const [activeId, setActiveId] = useState("que-es");
  const [query, setQuery] = useState("");

  const filteredSections = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return SECTIONS;

    return SECTIONS.filter((s) => {
      const hay = [
        s.title,
        s.tag,
        ...(s.content || []),
        ...(s.bullets || []),
        ...(s.keywords || [])
      ]
        .join(" ")
        .toLowerCase();
      return hay.includes(q);
    });
  }, [query]);

  const navItems = [
    { id: "que-es", label: "Definición" },
    { id: "importancia", label: "Importancia" },
    { id: "funciones", label: "Funciones" },
    { id: "gobierno", label: "Gobierno" },
    { id: "seguridad", label: "Seguridad" },
    { id: "servicios", label: "Servicios" },
    { id: "competencias", label: "Competencias" },
    { id: "cierre", label: "Cierre" }
  ];

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior: "smooth", block: "start" });
    setActiveId(id);
  };

  return (
    <div className="wrap">
      <header className="header">
        <div className="brand">
          <div className="logo" aria-hidden="true" />
          <div>
            <h1>Gerencia de las TIC</h1>
            <p>Web informativa</p>
          </div>
        </div>

        <nav className="nav">
          {navItems.map((it) => (
            <button
              key={it.id}
              className={`pill ${activeId === it.id ? "active" : ""}`}
              onClick={() => scrollTo(it.id)}
              type="button"
            >
              {it.label}
            </button>
          ))}
        </nav>
      </header>

      <section className="content">
        <aside className="side">
          <div className="card">
            <h4>Buscar contenido</h4>
            <input
              className="search"
              type="search"
              placeholder='Ej.: ITIL, COBIT, riesgos, SLA, seguridad...'
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <p className="hint">Filtrar contenido.</p>
          </div>

          <div className="card">
            <h4>Mapa rápido</h4>
            <ul className="list">
              {SECTIONS.map((s) => (
                <li key={s.id}>
                  <button className="linkBtn" onClick={() => scrollTo(s.id)} type="button">
                    {s.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="card">
            <h4>Idea central</h4>
            <p className="hint2">
              Gerencia TIC conecta estrategia y operación: decide <b>qué</b> tecnología se necesita,
              <b> por qué</b> aporta valor y <b>cómo</b> se gobierna para que funcione con seguridad y eficiencia.
            </p>
          </div>
        </aside>

        <main className="main">
          {filteredSections.length === 0 ? (
            <div className="section">
              <div className="sectionHead">
                <h3>Sin resultados</h3>
                <span className="tag">Búsqueda</span>
              </div>
              <p className="muted">
                No encontré coincidencias. Prueba: “COBIT”, “ITIL”, “SLA”, “BCP”, “DRP”, “seguridad”.
              </p>
            </div>
          ) : (
            filteredSections.map((s) => (
              <section key={s.id} id={s.id} className="section">
                <div className="sectionHead">
                  <h3>{s.title}</h3>
                  <span className="tag">{s.tag}</span>
                </div>

                <div className="grid">
                  {(s.content || []).map((p, idx) => (
                    <div className="item" key={idx}>
                      <p className="muted">{p}</p>
                    </div>
                  ))}
                </div>

                <ul className="list bullets">
                  {(s.bullets || []).map((b, idx) => (
                    <li key={idx}>{b}</li>
                  ))}
                </ul>
              </section>
            ))
          )}
        </main>
      </section>

      <footer className="footer">
        Página informativa sobre Gerencia de las Tecnologías de Información y Comunicación by Mauricio Rivera.
      </footer>
    </div>
  );
}
