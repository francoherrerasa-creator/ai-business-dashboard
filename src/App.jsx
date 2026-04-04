import { useState } from "react";

const inboundLeads = [
  { id: 1, name: "Carlos Méndez", phone: "55 1234 5678", product: "Caja seca 53'", budget: "~$300,000", level: "Caliente", notes: "Negocio de mudanzas, quiere 2 unidades", date: "02/04/2026", action: "Visita agendada sábado" },
  { id: 2, name: "Patricia Luna", phone: "222 333 4455", product: "3 Cajas secas 53'", budget: "$800,000", level: "Caliente", notes: "Flotilla para distribuidora, urgente", date: "02/04/2026", action: "⚡ Dar seguimiento HOY" },
  { id: 3, name: "Ana Torres", phone: "33 5555 1234", product: "Camión Freightliner", budget: "$600K-$700K", level: "Caliente", notes: "Empresa logística GDL", date: "01/04/2026", action: "Visita agendada viernes 10am" },
  { id: 4, name: "Roberto Vega", phone: "81 9876 5432", product: "Caja refrigerada", budget: "Por definir", level: "Tibio", notes: "Transporte alimentos, Monterrey", date: "01/04/2026", action: "Enviar fotos de inventario" },
  { id: 5, name: "Jorge Salinas", phone: "55 2233 4455", product: "Caja seca 53'", budget: "~$200,000", level: "Tibio", notes: "Primera compra, busca económico", date: "30/03/2026", action: "Seguimiento miércoles" },
  { id: 6, name: "Miguel Ríos", phone: "55 8765 4321", product: "Caja seca 48'", budget: "$400K-$500K", level: "Frío", notes: "Solo pidió info general", date: "29/03/2026", action: "Nurturing" },
];

const outboundProspects = [
  { id: 1, company: "Grupo JUMA Logística y Transportes", sector: "Transporte carga seca", location: "CDMX / EdoMex", contact: "WhatsApp: 5554761774", decisionMaker: "Dueño/Director General", linkedin: "", website: "", priority: "Alta", status: "Por contactar", reason: "Usan tractocamiones con caja seca 53'. Probable necesidad de reemplazo o ampliación.", suggestedMsg: "Hola, vi que manejan cajas secas de 53' en su operación. En Road Tractovan tenemos unidades seminuevas con garantía desde $185,000. ¿Les interesaría conocer nuestro inventario?" },
  { id: 2, company: "HABARRENT Transportes", sector: "Carga seca y plataformas", location: "Nacional", contact: "WhatsApp: 9932193406", decisionMaker: "Director de Operaciones", linkedin: "", website: "", priority: "Alta", status: "Por contactar", reason: "Cajas secas 53' y plataformas. Cobertura nacional = necesidad constante.", suggestedMsg: "Hola, somos Road Tractovan, especialistas en cajas secas seminuevas con garantía. Tenemos de 53' desde $185,000. ¿Les puedo enviar nuestro catálogo?" },
  { id: 3, company: "S.I. Móviles y Modulares S.A. de C.V.", sector: "Transporte especializado", location: "Nacional", contact: "WhatsApp: 55 5990 2321", decisionMaker: "Gerente de Flotilla", linkedin: "", website: "", priority: "Alta", status: "Por contactar", reason: "40+ años. Cajas secas y plataformas. Probable renovación de flotilla.", suggestedMsg: "Hola, sé que manejan cajas secas en su operación. Tenemos unidades seminuevas con Garantía Road desde $185,000. ¿Les interesa ver opciones?" },
  { id: 4, company: "Carga Express y Logística", sector: "Logística y transporte", location: "Monterrey / Nacional", contact: "LinkedIn", decisionMaker: "Carlos Alberto García", linkedin: "https://www.linkedin.com/in/carlos-alberto-garcia-b848259b/", website: "", priority: "Alta", status: "Por contactar", reason: "10+ años, México-USA-Canadá. Múltiples tipos de equipo.", suggestedMsg: "Hola Carlos, somos Road Tractovan. Tenemos cajas secas y refrigeradas seminuevas con garantía. ¿Puedo mandarles nuestro catálogo?" },
  { id: 5, company: "Mudanzas MyM (Grupo Traxión)", sector: "Mudanzas nacionales e intl.", location: "CDMX / Nacional", contact: "Web", decisionMaker: "Dir. Operaciones Traxión", linkedin: "", website: "https://traxion.global/mym", priority: "Alta", status: "Por contactar", reason: "70+ años. Empresa pública BMV. Gran operación de mudanzas.", suggestedMsg: "Hola, somos Road Tractovan. Tenemos cajas secas de 48' y 53' con Garantía Road. ¿Podemos enviarles nuestro catálogo?" },
  { id: 6, company: "Moving Me Mudanzas", sector: "Mudanzas profesionales", location: "CDMX", contact: "Web", decisionMaker: "Director General", linkedin: "", website: "https://movingmemx.com", priority: "Media", status: "Por contactar", reason: "Mudanzas locales y foráneas. Potencial de crecimiento de flotilla.", suggestedMsg: "Hola, si buscan ampliar su flotilla, tenemos cajas secas seminuevas desde $185,000 con garantía. ¿Les interesa?" },
  { id: 7, company: "Henco Global", sector: "Transporte LTL/FTL", location: "EdoMex / Monterrey", contact: "Web", decisionMaker: "Gerente Comercial", linkedin: "", website: "", priority: "Media", status: "Por contactar", reason: "Transporte terrestre con almacenes. Probable usuario de cajas secas.", suggestedMsg: "Hola, somos Road Tractovan. Ofrecemos cajas secas seminuevas con garantía, ideales para FTL. ¿Puedo enviarles catálogo?" },
  { id: 8, company: "Transspag Mudanzas", sector: "Mudanzas nacionales e intl.", location: "CDMX", contact: "Web", decisionMaker: "Director General", linkedin: "", website: "https://transspag.com", priority: "Media", status: "Mensaje enviado", reason: "Mudanzas nacionales e internacionales. Flota propia.", suggestedMsg: "Hola, tenemos cajas secas seminuevas ideales para mudanzas, desde $185,000. ¿Quieren conocer nuestro inventario?" },
];

const conversations = [
  { id: 1, name: "Carlos Méndez", lastMsg: "Me interesan las Hyundai 2007, ¿puedo ir el sábado?", time: "12 min", unread: true, type: "inbound" },
  { id: 2, name: "Patricia Luna", lastMsg: "Necesito 3 cajas para la próxima semana", time: "45 min", unread: true, type: "inbound" },
  { id: 3, name: "Ana Torres", lastMsg: "Perfecto, nos vemos el viernes a las 10am", time: "2 hrs", unread: false, type: "inbound" },
  { id: 4, name: "Roberto Vega", lastMsg: "¿Qué opciones de refrigeradas manejan?", time: "3 hrs", unread: false, type: "inbound" },
  { id: 5, name: "Transspag Mudanzas", lastMsg: "Gracias por la info, lo revisamos internamente", time: "1 día", unread: false, type: "outbound" },
];

const lc = { Caliente: { bg: "#ef4444", t: "#fff" }, Tibio: { bg: "#eab308", t: "#1a1a1a" }, Frío: { bg: "#3b82f6", t: "#fff" } };
const pc = { Alta: { bg: "#ef4444", t: "#fff" }, Media: { bg: "#eab308", t: "#1a1a1a" } };
const sc = { "Por contactar": "#6b7280", "Mensaje enviado": "#3b82f6", "Respondió": "#22c55e", "Visita agendada": "#a855f7" };

function Badge({ text, bg, color }) {
  return <span style={{ fontSize: 10, padding: "3px 10px", borderRadius: 99, fontWeight: 600, background: bg, color, letterSpacing: "0.02em" }}>{text}</span>;
}

function StatCard({ label, value, color, sub, icon }) {
  return (
    <div style={{ background: "rgba(255,255,255,0.025)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: 14, padding: "20px 22px", position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", top: 14, right: 18, fontSize: 28, opacity: 0.12 }}>{icon}</div>
      <div style={{ fontSize: 10, color: "#6b7280", fontFamily: "'JetBrains Mono', monospace", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 10 }}>{label}</div>
      <div style={{ fontSize: 34, fontWeight: 700, color, fontFamily: "'JetBrains Mono', monospace", lineHeight: 1 }}>{value}</div>
      <div style={{ fontSize: 11, color: "#4b5563", marginTop: 6 }}>{sub}</div>
    </div>
  );
}

function TableRow({ children, onClick }) {
  const [h, setH] = useState(false);
  return (
    <tr style={{ borderBottom: "1px solid rgba(255,255,255,0.04)", background: h ? "rgba(59,130,246,0.05)" : "transparent", cursor: onClick ? "pointer" : "default", transition: "background 0.15s" }}
      onMouseEnter={() => setH(true)} onMouseLeave={() => setH(false)} onClick={onClick}>{children}</tr>
  );
}

function ProspectModal({ prospect, onClose }) {
  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.7)", zIndex: 200, display: "flex", alignItems: "center", justifyContent: "center", backdropFilter: "blur(4px)" }} onClick={onClose}>
      <div style={{ background: "#1a1f2e", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 16, padding: 28, maxWidth: 580, width: "90%", maxHeight: "80vh", overflow: "auto" }} onClick={e => e.stopPropagation()}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "start", marginBottom: 20 }}>
          <div>
            <h2 style={{ fontSize: 20, fontWeight: 700, margin: 0 }}>{prospect.company}</h2>
            <div style={{ fontSize: 12, color: "#6b7280", marginTop: 4 }}>{prospect.sector} · {prospect.location}</div>
          </div>
          <button onClick={onClose} style={{ background: "rgba(255,255,255,0.1)", border: "none", color: "#9ca3af", width: 32, height: 32, borderRadius: 8, cursor: "pointer", fontSize: 16 }}>✕</button>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 16 }}>
          <div style={{ background: "rgba(255,255,255,0.03)", borderRadius: 10, padding: 14 }}>
            <div style={{ fontSize: 10, color: "#6b7280", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 6 }}>Decision Maker</div>
            <div style={{ fontSize: 13, fontWeight: 600 }}>{prospect.decisionMaker}</div>
            {prospect.linkedin && <a href={prospect.linkedin} target="_blank" rel="noopener noreferrer" style={{ fontSize: 11, color: "#3b82f6", textDecoration: "none", display: "block", marginTop: 4 }}>Ver LinkedIn →</a>}
          </div>
          <div style={{ background: "rgba(255,255,255,0.03)", borderRadius: 10, padding: 14 }}>
            <div style={{ fontSize: 10, color: "#6b7280", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 6 }}>Contacto</div>
            <div style={{ fontSize: 13 }}>{prospect.contact}</div>
            {prospect.website && <a href={prospect.website} target="_blank" rel="noopener noreferrer" style={{ fontSize: 11, color: "#3b82f6", textDecoration: "none", display: "block", marginTop: 4 }}>Visitar web →</a>}
          </div>
        </div>
        <div style={{ background: "rgba(255,255,255,0.03)", borderRadius: 10, padding: 14, marginBottom: 14 }}>
          <div style={{ fontSize: 10, color: "#6b7280", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 6 }}>Por qué es prospecto</div>
          <div style={{ fontSize: 13, lineHeight: 1.5 }}>{prospect.reason}</div>
        </div>
        <div style={{ background: "rgba(59,130,246,0.08)", border: "1px solid rgba(59,130,246,0.2)", borderRadius: 10, padding: 14 }}>
          <div style={{ fontSize: 10, color: "#3b82f6", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 6 }}>Mensaje sugerido</div>
          <div style={{ fontSize: 13, lineHeight: 1.5, color: "#d1d5db" }}>{prospect.suggestedMsg}</div>
          <button onClick={() => navigator.clipboard.writeText(prospect.suggestedMsg)} style={{ marginTop: 10, background: "#3b82f6", border: "none", color: "white", padding: "6px 14px", borderRadius: 6, fontSize: 11, fontWeight: 600, cursor: "pointer" }}>Copiar mensaje</button>
        </div>
      </div>
    </div>
  );
}

export default function Dashboard() {
  const [tab, setTab] = useState("dashboard");
  const [sel, setSel] = useState(null);

  const hotLeads = inboundLeads.filter(l => l.level === "Caliente").length;
  const warmLeads = inboundLeads.filter(l => l.level === "Tibio").length;
  const outContacted = outboundProspects.filter(p => p.status !== "Por contactar").length;
  const urgentActions = inboundLeads.filter(l => l.action.includes("⚡")).concat(inboundLeads.filter(l => l.action.includes("agendada")));
  const pipelineValue = "$800K+ en pipeline";

  const th = { padding: "10px 14px", textAlign: "left", fontWeight: 600, color: "#6b7280", fontSize: 9, textTransform: "uppercase", letterSpacing: "0.08em", fontFamily: "'JetBrains Mono', monospace" };
  const td = { padding: "10px 14px", fontSize: 12 };

  return (
    <div style={{ minHeight: "100vh", background: "#0b0f19", color: "#e5e7eb", fontFamily: "'DM Sans', sans-serif" }}>
      <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;700&display=swap" rel="stylesheet" />

      {sel && <ProspectModal prospect={sel} onClose={() => setSel(null)} />}

      {/* Header */}
      <div style={{ borderBottom: "1px solid rgba(255,255,255,0.06)", padding: "14px 28px", display: "flex", justifyContent: "space-between", alignItems: "center", background: "rgba(0,0,0,0.3)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 34, height: 34, borderRadius: 8, background: "linear-gradient(135deg, #3b82f6, #8b5cf6)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'JetBrains Mono', monospace", fontWeight: 700, fontSize: 12, color: "white" }}>AI</div>
          <div>
            <div style={{ fontWeight: 700, fontSize: 15, letterSpacing: "-0.02em" }}>AI Business</div>
            <div style={{ fontSize: 10, color: "#4b5563", fontFamily: "'JetBrains Mono', monospace" }}>Lead Intelligence Platform</div>
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#22c55e" }}></div>
          <span style={{ fontSize: 11, color: "#6b7280", fontFamily: "'JetBrains Mono', monospace" }}>Road Tractovan</span>
        </div>
      </div>

      {/* Nav */}
      <div style={{ display: "flex", gap: 2, padding: "12px 28px 0", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
        {["dashboard", "inbound", "outbound", "conversations"].map(t => (
          <button key={t} onClick={() => setTab(t)} style={{
            padding: "10px 18px", background: tab === t ? "rgba(59,130,246,0.12)" : "transparent",
            border: "none", borderBottom: tab === t ? "2px solid #3b82f6" : "2px solid transparent",
            color: tab === t ? "#3b82f6" : "#6b7280", cursor: "pointer", fontFamily: "'DM Sans'",
            fontSize: 12, fontWeight: 600, textTransform: "capitalize"
          }}>{t === "dashboard" ? "Dashboard" : t === "inbound" ? "Inbound" : t === "outbound" ? "Outbound" : "Conversaciones"}</button>
        ))}
      </div>

      <div style={{ padding: "22px 28px" }}>

        {tab === "dashboard" && (
          <div>
            {/* Executive Summary */}
            <div style={{ background: "linear-gradient(135deg, rgba(59,130,246,0.08), rgba(139,92,246,0.08))", border: "1px solid rgba(59,130,246,0.15)", borderRadius: 14, padding: "22px 26px", marginBottom: 20 }}>
              <div style={{ fontSize: 11, color: "#6b7280", fontFamily: "'JetBrains Mono', monospace", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 12 }}>Resumen ejecutivo — Semana del 31 Mar al 6 Abr 2026</div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                <div>
                  <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 10, color: "#3b82f6" }}>📥 Inbound</div>
                  <div style={{ fontSize: 13, lineHeight: 2, color: "#d1d5db" }}>
                    <span style={{ color: "#22c55e", fontFamily: "'JetBrains Mono', monospace", fontWeight: 700 }}>{inboundLeads.length}</span> leads entraron por WhatsApp/Web<br/>
                    <span style={{ color: "#ef4444", fontFamily: "'JetBrains Mono', monospace", fontWeight: 700 }}>{hotLeads}</span> calientes — listos para cerrar<br/>
                    <span style={{ color: "#eab308", fontFamily: "'JetBrains Mono', monospace", fontWeight: 700 }}>{warmLeads}</span> tibios — requieren seguimiento<br/>
                    <span style={{ color: "#22c55e", fontFamily: "'JetBrains Mono', monospace", fontWeight: 700 }}>2</span> visitas al patio agendadas esta semana
                  </div>
                </div>
                <div>
                  <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 10, color: "#8b5cf6" }}>🎯 Outbound</div>
                  <div style={{ fontSize: 13, lineHeight: 2, color: "#d1d5db" }}>
                    <span style={{ color: "#8b5cf6", fontFamily: "'JetBrains Mono', monospace", fontWeight: 700 }}>{outboundProspects.length}</span> prospectos en pipeline de hunting<br/>
                    <span style={{ color: "#3b82f6", fontFamily: "'JetBrains Mono', monospace", fontWeight: 700 }}>{outContacted}</span> contactados — esperando respuesta<br/>
                    <span style={{ color: "#ef4444", fontFamily: "'JetBrains Mono', monospace", fontWeight: 700 }}>{outboundProspects.filter(p=>p.priority==="Alta").length}</span> de prioridad alta pendientes<br/>
                    <span style={{ fontFamily: "'JetBrains Mono', monospace", fontWeight: 700, color: "#22c55e" }}>{pipelineValue}</span>
                  </div>
                </div>
              </div>
              {/* Urgent actions */}
              <div style={{ marginTop: 16, paddingTop: 14, borderTop: "1px solid rgba(255,255,255,0.08)" }}>
                <div style={{ fontSize: 11, fontWeight: 700, color: "#ef4444", marginBottom: 8, display: "flex", alignItems: "center", gap: 6 }}>
                  ⚡ Acciones urgentes
                </div>
                <div style={{ fontSize: 12, lineHeight: 1.8, color: "#d1d5db" }}>
                  <div>→ <strong>Patricia Luna</strong> necesita 3 cajas URGENTE ($800K) — dar seguimiento hoy</div>
                  <div>→ <strong>Carlos Méndez</strong> — visita al patio este sábado, confirmar asistencia</div>
                  <div>→ <strong>Ana Torres</strong> — visita viernes 10am, preparar Freightliner Cascadia para mostrar</div>
                  <div>→ <strong>5 prospectos</strong> de prioridad alta sin contactar en outbound</div>
                </div>
              </div>
            </div>

            {/* Stats */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 14, marginBottom: 20 }}>
              <StatCard label="Leads inbound" value={inboundLeads.length} color="#3b82f6" sub={`${hotLeads} calientes`} icon="📥" />
              <StatCard label="Prospectos outbound" value={outboundProspects.length} color="#8b5cf6" sub={`${outContacted} contactados`} icon="🎯" />
              <StatCard label="Visitas agendadas" value={2} color="#22c55e" sub="Esta semana" icon="📍" />
              <StatCard label="Pipeline estimado" value="$800K+" color="#f59e0b" sub="En oportunidades activas" icon="💰" />
            </div>

            {/* Quick tables */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
              <div style={{ background: "rgba(255,255,255,0.025)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: 14, padding: 18 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
                  <span style={{ fontSize: 13, fontWeight: 700 }}>📥 Inbound recientes</span>
                  <button onClick={() => setTab("inbound")} style={{ fontSize: 10, color: "#3b82f6", background: "none", border: "none", cursor: "pointer", fontWeight: 600 }}>Ver todos →</button>
                </div>
                {inboundLeads.slice(0, 4).map(l => (
                  <div key={l.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "8px 0", borderBottom: "1px solid rgba(255,255,255,0.04)" }}>
                    <div>
                      <div style={{ fontWeight: 600, fontSize: 12 }}>{l.name}</div>
                      <div style={{ fontSize: 10, color: "#6b7280" }}>{l.product} · {l.budget}</div>
                    </div>
                    <Badge text={l.level} bg={lc[l.level].bg} color={lc[l.level].t} />
                  </div>
                ))}
              </div>
              <div style={{ background: "rgba(255,255,255,0.025)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: 14, padding: 18 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
                  <span style={{ fontSize: 13, fontWeight: 700 }}>🎯 Outbound activos</span>
                  <button onClick={() => setTab("outbound")} style={{ fontSize: 10, color: "#8b5cf6", background: "none", border: "none", cursor: "pointer", fontWeight: 600 }}>Ver todos →</button>
                </div>
                {outboundProspects.slice(0, 4).map(p => (
                  <div key={p.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "8px 0", borderBottom: "1px solid rgba(255,255,255,0.04)", cursor: "pointer" }} onClick={() => setSel(p)}>
                    <div>
                      <div style={{ fontWeight: 600, fontSize: 12 }}>{p.company}</div>
                      <div style={{ fontSize: 10, color: "#6b7280" }}>{p.decisionMaker}</div>
                    </div>
                    <span style={{ fontSize: 9, padding: "3px 8px", borderRadius: 99, border: `1px solid ${sc[p.status]}`, color: sc[p.status], fontWeight: 500 }}>{p.status}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {tab === "inbound" && (
          <div style={{ background: "rgba(255,255,255,0.025)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: 14, overflow: "hidden" }}>
            <div style={{ padding: "14px 18px", borderBottom: "1px solid rgba(255,255,255,0.06)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <span style={{ fontSize: 14 }}>📥</span>
                <span style={{ fontWeight: 700, fontSize: 14 }}>Inbound Leads</span>
                <span style={{ fontSize: 11, color: "#6b7280" }}>— WhatsApp / Web</span>
              </div>
              <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: "#3b82f6" }}>{inboundLeads.length} leads</span>
            </div>
            <div style={{ overflowX: "auto" }}>
              <table style={{ width: "100%", borderCollapse: "collapse" }}>
                <thead><tr style={{ background: "rgba(255,255,255,0.03)" }}>
                  {["Fecha", "Nombre", "Teléfono", "Producto", "Presupuesto", "Nivel", "Siguiente acción"].map(h => <th key={h} style={th}>{h}</th>)}
                </tr></thead>
                <tbody>
                  {inboundLeads.map(l => (
                    <TableRow key={l.id}>
                      <td style={{ ...td, fontFamily: "'JetBrains Mono', monospace", color: "#6b7280", fontSize: 11 }}>{l.date}</td>
                      <td style={{ ...td, fontWeight: 600 }}>{l.name}</td>
                      <td style={{ ...td, fontFamily: "'JetBrains Mono', monospace", color: "#9ca3af", fontSize: 11 }}>{l.phone}</td>
                      <td style={td}>{l.product}</td>
                      <td style={{ ...td, color: "#22c55e", fontFamily: "'JetBrains Mono', monospace" }}>{l.budget}</td>
                      <td style={td}><Badge text={l.level} bg={lc[l.level].bg} color={lc[l.level].t} /></td>
                      <td style={{ ...td, color: l.action.includes("⚡") ? "#ef4444" : "#9ca3af", fontWeight: l.action.includes("⚡") ? 600 : 400 }}>{l.action}</td>
                    </TableRow>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {tab === "outbound" && (
          <div style={{ background: "rgba(255,255,255,0.025)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: 14, overflow: "hidden" }}>
            <div style={{ padding: "14px 18px", borderBottom: "1px solid rgba(255,255,255,0.06)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <span style={{ fontSize: 14 }}>🎯</span>
                <span style={{ fontWeight: 700, fontSize: 14 }}>Outbound Prospects</span>
                <span style={{ fontSize: 11, color: "#6b7280" }}>— Hunting proactivo</span>
              </div>
              <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: "#8b5cf6" }}>{outboundProspects.length} prospectos</span>
            </div>
            <div style={{ overflowX: "auto" }}>
              <table style={{ width: "100%", borderCollapse: "collapse" }}>
                <thead><tr style={{ background: "rgba(255,255,255,0.03)" }}>
                  {["Empresa", "Sector", "Ubicación", "Decision Maker", "Prioridad", "Status"].map(h => <th key={h} style={th}>{h}</th>)}
                </tr></thead>
                <tbody>
                  {outboundProspects.map(p => (
                    <TableRow key={p.id} onClick={() => setSel(p)}>
                      <td style={{ ...td, fontWeight: 600, color: "#3b82f6" }}>{p.company}</td>
                      <td style={{ ...td, color: "#9ca3af" }}>{p.sector}</td>
                      <td style={{ ...td, color: "#6b7280" }}>{p.location}</td>
                      <td style={{ ...td, fontSize: 11 }}>
                        {p.decisionMaker}
                        {p.linkedin && <a href={p.linkedin} target="_blank" rel="noopener noreferrer" onClick={e => e.stopPropagation()} style={{ color: "#3b82f6", marginLeft: 6, fontSize: 10 }}>LinkedIn</a>}
                      </td>
                      <td style={td}><Badge text={p.priority} bg={pc[p.priority].bg} color={pc[p.priority].t} /></td>
                      <td style={td}><span style={{ fontSize: 10, padding: "3px 8px", borderRadius: 99, border: `1px solid ${sc[p.status]}`, color: sc[p.status], fontWeight: 500 }}>{p.status}</span></td>
                    </TableRow>
                  ))}
                </tbody>
              </table>
            </div>
            <div style={{ padding: 14, borderTop: "1px solid rgba(255,255,255,0.04)", fontSize: 11, color: "#4b5563" }}>
              💡 Click en cualquier empresa para ver detalles, decision maker y copiar mensaje sugerido
            </div>
          </div>
        )}

        {tab === "conversations" && (
          <div style={{ display: "grid", gridTemplateColumns: "280px 1fr", gap: 14, height: "calc(100vh - 180px)" }}>
            <div style={{ background: "rgba(255,255,255,0.025)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: 14, overflow: "auto" }}>
              <div style={{ padding: "14px", borderBottom: "1px solid rgba(255,255,255,0.06)", fontWeight: 700, fontSize: 13 }}>Conversaciones</div>
              {conversations.map(c => (
                <div key={c.id} style={{ padding: "10px 14px", borderBottom: "1px solid rgba(255,255,255,0.04)", cursor: "pointer" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span style={{ fontWeight: 600, fontSize: 12, display: "flex", alignItems: "center", gap: 6 }}>
                      {c.unread && <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#3b82f6" }}></span>}
                      {c.name}
                    </span>
                    <span style={{ fontSize: 9, color: "#4b5563" }}>{c.time}</span>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 6, marginTop: 3 }}>
                    <span style={{ fontSize: 8, padding: "1px 5px", borderRadius: 4, background: c.type === "inbound" ? "rgba(59,130,246,0.15)" : "rgba(139,92,246,0.15)", color: c.type === "inbound" ? "#3b82f6" : "#8b5cf6", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em" }}>{c.type}</span>
                    <span style={{ fontSize: 10, color: "#6b7280", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", maxWidth: 170 }}>{c.lastMsg}</span>
                  </div>
                </div>
              ))}
            </div>
            <div style={{ background: "rgba(255,255,255,0.025)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: 14, display: "flex", flexDirection: "column" }}>
              <div style={{ padding: "14px 18px", borderBottom: "1px solid rgba(255,255,255,0.06)", fontWeight: 700, fontSize: 13, display: "flex", alignItems: "center", gap: 8 }}>
                Carlos Méndez
                <span style={{ fontSize: 8, padding: "1px 5px", borderRadius: 4, background: "rgba(59,130,246,0.15)", color: "#3b82f6", fontWeight: 600, textTransform: "uppercase" }}>inbound</span>
                <Badge text="Caliente" bg="#ef4444" color="#fff" />
              </div>
              <div style={{ flex: 1, padding: 18, overflow: "auto", display: "flex", flexDirection: "column", gap: 10 }}>
                {[
                  { r: "user", t: "Hola, busco una caja seca de 53 pies para mi negocio de mudanzas, mi cel es 55 1234 5678" },
                  { r: "bot", t: "¡Hola Carlos! Tenemos varias opciones de 53 pies. Las Hyundai 2007 a $289,000 son excelentes para mudanzas. Todas incluyen Garantía Road. ¿Te gustaría venir a verlas al patio?" },
                  { r: "user", t: "Me interesan las Hyundai, ¿puedo ir el sábado?" },
                  { r: "bot", t: "¡Perfecto! Te paso el link para que agendes tu visita al patio, eliges día y hora en un momento 📲\nhttps://cal.com/road-tractovan/visita-patio\n\nEstamos en Tepotzotlán, de lunes a viernes de 9 a 5, sábados de 10 a 2." },
                ].map((m, i) => (
                  <div key={i} style={{ alignSelf: m.r === "user" ? "flex-start" : "flex-end", background: m.r === "user" ? "rgba(255,255,255,0.06)" : "rgba(59,130,246,0.12)", padding: "10px 14px", borderRadius: m.r === "user" ? "4px 12px 12px 12px" : "12px 4px 12px 12px", maxWidth: "75%", fontSize: 12, lineHeight: 1.5, whiteSpace: "pre-wrap" }}>
                    {m.t}
                  </div>
                ))}
              </div>
              <div style={{ padding: 12, borderTop: "1px solid rgba(255,255,255,0.06)", fontSize: 11, color: "#4b5563", textAlign: "center" }}>
                Bot respondió automáticamente · Lead registrado en Google Sheets · Visita agendada vía Cal.com
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

