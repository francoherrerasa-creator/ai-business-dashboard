import { useState, useEffect } from "react";

const leads = [
  { id: 1, name: "Carlos Méndez", phone: "55 1234 5678", product: "Caja seca 53 pies", budget: "~$300,000", level: "Caliente", notes: "Negocio de mudanzas, quiere 2 unidades", date: "01/04/2026", source: "WhatsApp" },
  { id: 2, name: "Roberto Vega", phone: "81 9876 5432", product: "Caja refrigerada", budget: "Por definir", level: "Tibio", notes: "Transporte de alimentos, desde Monterrey", date: "01/04/2026", source: "WhatsApp" },
  { id: 3, name: "Ana Torres", phone: "33 5555 1234", product: "Camión Freightliner", budget: "$600,000-$700,000", level: "Caliente", notes: "Empresa de logística, visita agendada viernes", date: "31/03/2026", source: "Web" },
  { id: 4, name: "Miguel Ríos", phone: "55 8765 4321", product: "Caja seca 48 pies", budget: "$400,000-$500,000", level: "Frío", notes: "Solo pidió información general", date: "30/03/2026", source: "WhatsApp" },
  { id: 5, name: "Patricia Luna", phone: "222 333 4455", product: "3 Cajas secas 53 pies", budget: "$800,000 total", level: "Caliente", notes: "Flotilla para distribuidora, urgente", date: "02/04/2026", source: "Email" },
  { id: 6, name: "Jorge Salinas", phone: "55 2233 4455", product: "Caja seca 53 pies", budget: "~$200,000", level: "Tibio", notes: "Busca opciones económicas, primera compra", date: "29/03/2026", source: "WhatsApp" },
];

const prospects = [
  { id: 1, company: "Grupo JUMA Logística", sector: "Transporte carga", location: "CDMX", priority: "Alta", status: "Por contactar" },
  { id: 2, company: "HABARRENT Transportes", sector: "Carga nacional", location: "Tabasco/Nacional", priority: "Alta", status: "Por contactar" },
  { id: 3, company: "Express Cargo México", sector: "Logística 3PL", location: "Monterrey", priority: "Alta", status: "Mensaje enviado" },
  { id: 4, company: "Mudanzas MyM (Traxion)", sector: "Mudanzas", location: "Nacional", priority: "Alta", status: "Por contactar" },
  { id: 5, company: "S.I. Móviles y Modulares", sector: "Transporte especializado", location: "Nacional", priority: "Alta", status: "Respondió" },
  { id: 6, company: "Moving Me Mudanzas", sector: "Mudanzas", location: "CDMX", priority: "Media", status: "Por contactar" },
  { id: 7, company: "Henco Global", sector: "Transporte LTL/FTL", location: "EdoMex/NL", priority: "Media", status: "Por contactar" },
  { id: 8, company: "Transspag", sector: "Mudanzas int.", location: "CDMX", priority: "Media", status: "Mensaje enviado" },
];

const conversations = [
  { id: 1, name: "Carlos Méndez", lastMsg: "Me interesan las Hyundai 2007, ¿puedo ir el sábado?", time: "Hace 12 min", unread: true },
  { id: 2, name: "Patricia Luna", lastMsg: "Necesito 3 cajas para la próxima semana, ¿tienen disponibles?", time: "Hace 45 min", unread: true },
  { id: 3, name: "Ana Torres", lastMsg: "Perfecto, nos vemos el viernes a las 10am", time: "Hace 2 hrs", unread: false },
  { id: 4, name: "Roberto Vega", lastMsg: "¿Qué opciones de refrigeradas manejan?", time: "Hace 3 hrs", unread: false },
];

const levelColors = {
  Caliente: { bg: "rgb(239,68,68)", text: "white" },
  Tibio: { bg: "rgb(234,179,8)", text: "rgb(30,30,30)" },
  Frío: { bg: "rgb(59,130,246)", text: "white" },
};

const priorityColors = {
  Alta: { bg: "rgb(239,68,68)", text: "white" },
  Media: { bg: "rgb(234,179,8)", text: "rgb(30,30,30)" },
  Baja: { bg: "rgb(107,114,128)", text: "white" },
};

const statusColors = {
  "Por contactar": "rgb(107,114,128)",
  "Mensaje enviado": "rgb(59,130,246)",
  "Respondió": "rgb(34,197,94)",
  "Visita agendada": "rgb(168,85,247)",
  "Cerrado": "rgb(239,68,68)",
};

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [chatOpen, setChatOpen] = useState(false);
  const [chatMessages, setChatMessages] = useState([
    { role: "assistant", text: "¡Hola! Soy el asistente de Road Tractovan. ¿En qué te puedo ayudar?" }
  ]);
  const [chatInput, setChatInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [animatedStats, setAnimatedStats] = useState({ leads: 0, hot: 0, visits: 0, conversion: 0 });

  useEffect(() => {
    const timer = setTimeout(() => {
      setAnimatedStats({ leads: 6, hot: 3, visits: 2, conversion: 33 });
    }, 300);
    return () => clearTimeout(timer);
  }, []);

  const handleSendChat = async () => {
    if (!chatInput.trim()) return;
    const userMsg = chatInput;
    setChatMessages(prev => [...prev, { role: "user", text: userMsg }]);
    setChatInput("");
    setIsTyping(true);

    try {
      const response = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          system: `Eres el asistente de ventas de Road Tractovan, empresa de venta de equipo de transporte seminuevo. Ubicados en Tepotzotlán, Estado de México. Responde en español, profesional y directo. Teléfono: 55 2528 0531. Web: roadtractovan.com.mx. Horarios: L-V 9-5, Sáb 10-2 previa cita. Inventario: Cajas secas 53' desde $185,000 hasta $480,000 (Vanguard, Great Dane, Hyundai, Wabash, Utility, Ramírez). Camiones Freightliner desde $545,000. Garantía Road incluida. Link para agendar visita: https://cal.com/road-tractovan/visita-patio`,
          messages: [{ role: "user", content: userMsg }],
        })
      });
      const data = await response.json();
      const reply = data.content?.map(i => i.text || "").join("\n") || "Error al procesar tu mensaje.";
      setChatMessages(prev => [...prev, { role: "assistant", text: reply }]);
    } catch {
      setChatMessages(prev => [...prev, { role: "assistant", text: "Error de conexión. Intenta de nuevo." }]);
    }
    setIsTyping(false);
  };

  return (
    <div style={{ minHeight: "100vh", background: "linear-gradient(135deg, #0a0a0f 0%, #111827 50%, #0a0a0f 100%)", color: "#e5e7eb", fontFamily: "'DM Sans', sans-serif", position: "relative" }}>
      <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Space+Mono:wght@400;700&display=swap" rel="stylesheet" />
      
      {/* Header */}
      <div style={{ borderBottom: "1px solid rgba(255,255,255,0.06)", padding: "16px 32px", display: "flex", justifyContent: "space-between", alignItems: "center", backdropFilter: "blur(20px)", background: "rgba(0,0,0,0.4)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <div style={{ width: 36, height: 36, borderRadius: 8, background: "linear-gradient(135deg, #3b82f6, #8b5cf6)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Space Mono', monospace", fontWeight: 700, fontSize: 14, color: "white" }}>AI</div>
          <div>
            <div style={{ fontWeight: 700, fontSize: 16, letterSpacing: "-0.02em" }}>AI Business</div>
            <div style={{ fontSize: 11, color: "#6b7280", fontFamily: "'Space Mono', monospace" }}>Lead Intelligence Platform</div>
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <div style={{ fontSize: 12, color: "#6b7280", fontFamily: "'Space Mono', monospace" }}>Road Tractovan</div>
          <div style={{ width: 32, height: 32, borderRadius: "50%", background: "linear-gradient(135deg, #f59e0b, #ef4444)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: 700 }}>RT</div>
        </div>
      </div>

      {/* Nav */}
      <div style={{ display: "flex", gap: "4px", padding: "16px 32px 0", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
        {[
          { id: "dashboard", label: "Dashboard", icon: "◉" },
          { id: "leads", label: "Leads", icon: "◎" },
          { id: "prospects", label: "Prospectos", icon: "◈" },
          { id: "conversations", label: "Conversaciones", icon: "◇" },
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            style={{
              padding: "10px 20px",
              background: activeTab === tab.id ? "rgba(59,130,246,0.15)" : "transparent",
              border: "none",
              borderBottom: activeTab === tab.id ? "2px solid #3b82f6" : "2px solid transparent",
              color: activeTab === tab.id ? "#3b82f6" : "#6b7280",
              cursor: "pointer",
              fontFamily: "'DM Sans', sans-serif",
              fontSize: 13,
              fontWeight: 600,
              display: "flex",
              alignItems: "center",
              gap: 6,
              transition: "all 0.2s"
            }}
          >
            <span style={{ fontSize: 16 }}>{tab.icon}</span>
            {tab.label}
          </button>
        ))}
      </div>

      {/* Content */}
      <div style={{ padding: "24px 32px" }}>
        
        {activeTab === "dashboard" && (
          <div>
            {/* Stats */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16, marginBottom: 24 }}>
              {[
                { label: "Leads este mes", value: animatedStats.leads, color: "#3b82f6", sub: "+2 esta semana" },
                { label: "Leads calientes", value: animatedStats.hot, color: "#ef4444", sub: "Requieren seguimiento" },
                { label: "Visitas agendadas", value: animatedStats.visits, color: "#8b5cf6", sub: "Esta semana" },
                { label: "Tasa de conversión", value: `${animatedStats.conversion}%`, color: "#10b981", sub: "Lead → Visita" },
              ].map((stat, i) => (
                <div key={i} style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: 12, padding: 20, transition: "all 0.5s" }}>
                  <div style={{ fontSize: 11, color: "#6b7280", fontFamily: "'Space Mono', monospace", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 8 }}>{stat.label}</div>
                  <div style={{ fontSize: 32, fontWeight: 700, color: stat.color, fontFamily: "'Space Mono', monospace", transition: "all 0.8s" }}>{stat.value}</div>
                  <div style={{ fontSize: 11, color: "#4b5563", marginTop: 4 }}>{stat.sub}</div>
                </div>
              ))}
            </div>

            {/* Recent leads + conversations */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
              <div style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: 12, padding: 20 }}>
                <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 16, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span>Últimos leads</span>
                  <span style={{ fontSize: 11, color: "#3b82f6", cursor: "pointer" }} onClick={() => setActiveTab("leads")}>Ver todos →</span>
                </div>
                {leads.slice(0, 4).map(lead => (
                  <div key={lead.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 0", borderBottom: "1px solid rgba(255,255,255,0.04)" }}>
                    <div>
                      <div style={{ fontWeight: 600, fontSize: 13 }}>{lead.name}</div>
                      <div style={{ fontSize: 11, color: "#6b7280" }}>{lead.product}</div>
                    </div>
                    <span style={{ fontSize: 10, padding: "3px 8px", borderRadius: 99, fontWeight: 600, background: levelColors[lead.level].bg, color: levelColors[lead.level].text }}>{lead.level}</span>
                  </div>
                ))}
              </div>
              <div style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: 12, padding: 20 }}>
                <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 16, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span>Conversaciones activas</span>
                  <span style={{ fontSize: 11, color: "#3b82f6", cursor: "pointer" }} onClick={() => setActiveTab("conversations")}>Ver todas →</span>
                </div>
                {conversations.map(conv => (
                  <div key={conv.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 0", borderBottom: "1px solid rgba(255,255,255,0.04)" }}>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontWeight: 600, fontSize: 13, display: "flex", alignItems: "center", gap: 6 }}>
                        {conv.name}
                        {conv.unread && <span style={{ width: 7, height: 7, borderRadius: "50%", background: "#3b82f6" }}></span>}
                      </div>
                      <div style={{ fontSize: 11, color: "#6b7280", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", maxWidth: 280 }}>{conv.lastMsg}</div>
                    </div>
                    <div style={{ fontSize: 10, color: "#4b5563", whiteSpace: "nowrap" }}>{conv.time}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === "leads" && (
          <div style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: 12, overflow: "hidden" }}>
            <div style={{ padding: "16px 20px", borderBottom: "1px solid rgba(255,255,255,0.06)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontWeight: 700 }}>Leads ({leads.length})</span>
              <div style={{ fontSize: 11, color: "#6b7280", fontFamily: "'Space Mono', monospace" }}>Registrados automáticamente por el bot</div>
            </div>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12 }}>
              <thead>
                <tr style={{ background: "rgba(255,255,255,0.03)" }}>
                  {["Fecha", "Nombre", "Teléfono", "Producto", "Presupuesto", "Nivel", "Fuente", "Notas"].map(h => (
                    <th key={h} style={{ padding: "10px 14px", textAlign: "left", fontWeight: 600, color: "#6b7280", fontSize: 10, textTransform: "uppercase", letterSpacing: "0.05em", fontFamily: "'Space Mono', monospace" }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {leads.map(lead => (
                  <tr key={lead.id} style={{ borderBottom: "1px solid rgba(255,255,255,0.04)", transition: "background 0.2s" }}
                    onMouseOver={e => e.currentTarget.style.background = "rgba(59,130,246,0.05)"}
                    onMouseOut={e => e.currentTarget.style.background = "transparent"}>
                    <td style={{ padding: "10px 14px", fontFamily: "'Space Mono', monospace", color: "#6b7280" }}>{lead.date}</td>
                    <td style={{ padding: "10px 14px", fontWeight: 600 }}>{lead.name}</td>
                    <td style={{ padding: "10px 14px", fontFamily: "'Space Mono', monospace", color: "#9ca3af" }}>{lead.phone}</td>
                    <td style={{ padding: "10px 14px" }}>{lead.product}</td>
                    <td style={{ padding: "10px 14px", color: "#10b981", fontFamily: "'Space Mono', monospace" }}>{lead.budget}</td>
                    <td style={{ padding: "10px 14px" }}>
                      <span style={{ fontSize: 10, padding: "3px 8px", borderRadius: 99, fontWeight: 600, background: levelColors[lead.level].bg, color: levelColors[lead.level].text }}>{lead.level}</span>
                    </td>
                    <td style={{ padding: "10px 14px", color: "#6b7280" }}>{lead.source}</td>
                    <td style={{ padding: "10px 14px", color: "#6b7280", maxWidth: 200, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{lead.notes}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {activeTab === "prospects" && (
          <div style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: 12, overflow: "hidden" }}>
            <div style={{ padding: "16px 20px", borderBottom: "1px solid rgba(255,255,255,0.06)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontWeight: 700 }}>Prospectos ({prospects.length})</span>
              <button style={{ background: "linear-gradient(135deg, #3b82f6, #8b5cf6)", border: "none", color: "white", padding: "6px 14px", borderRadius: 8, fontSize: 12, fontWeight: 600, cursor: "pointer" }}>+ Buscar nuevos prospectos</button>
            </div>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12 }}>
              <thead>
                <tr style={{ background: "rgba(255,255,255,0.03)" }}>
                  {["Empresa", "Sector", "Ubicación", "Prioridad", "Status"].map(h => (
                    <th key={h} style={{ padding: "10px 14px", textAlign: "left", fontWeight: 600, color: "#6b7280", fontSize: 10, textTransform: "uppercase", letterSpacing: "0.05em", fontFamily: "'Space Mono', monospace" }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {prospects.map(p => (
                  <tr key={p.id} style={{ borderBottom: "1px solid rgba(255,255,255,0.04)", transition: "background 0.2s" }}
                    onMouseOver={e => e.currentTarget.style.background = "rgba(59,130,246,0.05)"}
                    onMouseOut={e => e.currentTarget.style.background = "transparent"}>
                    <td style={{ padding: "10px 14px", fontWeight: 600 }}>{p.company}</td>
                    <td style={{ padding: "10px 14px", color: "#9ca3af" }}>{p.sector}</td>
                    <td style={{ padding: "10px 14px", color: "#6b7280" }}>{p.location}</td>
                    <td style={{ padding: "10px 14px" }}>
                      <span style={{ fontSize: 10, padding: "3px 8px", borderRadius: 99, fontWeight: 600, background: priorityColors[p.priority].bg, color: priorityColors[p.priority].text }}>{p.priority}</span>
                    </td>
                    <td style={{ padding: "10px 14px" }}>
                      <span style={{ fontSize: 10, padding: "3px 8px", borderRadius: 99, fontWeight: 500, border: `1px solid ${statusColors[p.status]}`, color: statusColors[p.status] }}>{p.status}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {activeTab === "conversations" && (
          <div style={{ display: "grid", gridTemplateColumns: "300px 1fr", gap: 16, height: "calc(100vh - 200px)" }}>
            <div style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: 12, overflow: "auto" }}>
              <div style={{ padding: "16px", borderBottom: "1px solid rgba(255,255,255,0.06)", fontWeight: 700, fontSize: 14 }}>Conversaciones</div>
              {conversations.map(conv => (
                <div key={conv.id} style={{ padding: "12px 16px", borderBottom: "1px solid rgba(255,255,255,0.04)", cursor: "pointer", transition: "background 0.2s" }}
                  onMouseOver={e => e.currentTarget.style.background = "rgba(59,130,246,0.08)"}
                  onMouseOut={e => e.currentTarget.style.background = "transparent"}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span style={{ fontWeight: 600, fontSize: 13, display: "flex", alignItems: "center", gap: 6 }}>
                      {conv.name}
                      {conv.unread && <span style={{ width: 7, height: 7, borderRadius: "50%", background: "#3b82f6" }}></span>}
                    </span>
                    <span style={{ fontSize: 10, color: "#4b5563" }}>{conv.time}</span>
                  </div>
                  <div style={{ fontSize: 11, color: "#6b7280", marginTop: 4, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{conv.lastMsg}</div>
                </div>
              ))}
            </div>
            <div style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: 12, display: "flex", flexDirection: "column" }}>
              <div style={{ padding: "16px 20px", borderBottom: "1px solid rgba(255,255,255,0.06)", fontWeight: 700, fontSize: 14 }}>Carlos Méndez</div>
              <div style={{ flex: 1, padding: 20, overflow: "auto", display: "flex", flexDirection: "column", gap: 12 }}>
                <div style={{ alignSelf: "flex-start", background: "rgba(255,255,255,0.06)", padding: "10px 14px", borderRadius: "4px 12px 12px 12px", maxWidth: "70%", fontSize: 13 }}>Hola, busco una caja seca de 53 pies para mi negocio de mudanzas, mi cel es 55 1234 5678</div>
                <div style={{ alignSelf: "flex-end", background: "rgba(59,130,246,0.2)", padding: "10px 14px", borderRadius: "12px 4px 12px 12px", maxWidth: "70%", fontSize: 13 }}>¡Hola Carlos! Tenemos varias opciones de 53 pies. Las Hyundai 2007 a $289,000 son excelentes. ¿Te gustaría venir a verlas al patio?</div>
                <div style={{ alignSelf: "flex-start", background: "rgba(255,255,255,0.06)", padding: "10px 14px", borderRadius: "4px 12px 12px 12px", maxWidth: "70%", fontSize: 13 }}>Me interesan las Hyundai, ¿puedo ir el sábado?</div>
                <div style={{ alignSelf: "flex-end", background: "rgba(59,130,246,0.2)", padding: "10px 14px", borderRadius: "12px 4px 12px 12px", maxWidth: "70%", fontSize: 13 }}>¡Claro! Te paso el link para que agendes: cal.com/road-tractovan/visita-patio 📲</div>
              </div>
              <div style={{ padding: "12px 20px", borderTop: "1px solid rgba(255,255,255,0.06)", display: "flex", gap: 8 }}>
                <div style={{ flex: 1, background: "rgba(255,255,255,0.06)", borderRadius: 8, padding: "10px 14px", fontSize: 13, color: "#6b7280" }}>El bot responde automáticamente...</div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Chat FAB */}
      <button onClick={() => setChatOpen(!chatOpen)} style={{ position: "fixed", bottom: 24, right: 24, width: 56, height: 56, borderRadius: "50%", background: "linear-gradient(135deg, #3b82f6, #8b5cf6)", border: "none", color: "white", fontSize: 24, cursor: "pointer", boxShadow: "0 8px 32px rgba(59,130,246,0.4)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 100, transition: "transform 0.2s" }}
        onMouseOver={e => e.currentTarget.style.transform = "scale(1.1)"}
        onMouseOut={e => e.currentTarget.style.transform = "scale(1)"}>
        {chatOpen ? "✕" : "💬"}
      </button>

      {/* Chat Window */}
      {chatOpen && (
        <div style={{ position: "fixed", bottom: 90, right: 24, width: 380, height: 500, background: "#111827", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 16, display: "flex", flexDirection: "column", zIndex: 100, boxShadow: "0 20px 60px rgba(0,0,0,0.5)" }}>
          <div style={{ padding: "14px 18px", borderBottom: "1px solid rgba(255,255,255,0.06)", fontWeight: 700, fontSize: 13, display: "flex", alignItems: "center", gap: 8 }}>
            <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#10b981" }}></span>
            Bot Road Tractovan — En vivo
          </div>
          <div style={{ flex: 1, overflow: "auto", padding: 16, display: "flex", flexDirection: "column", gap: 10 }}>
            {chatMessages.map((msg, i) => (
              <div key={i} style={{ alignSelf: msg.role === "user" ? "flex-end" : "flex-start", background: msg.role === "user" ? "rgba(59,130,246,0.2)" : "rgba(255,255,255,0.06)", padding: "10px 14px", borderRadius: msg.role === "user" ? "12px 4px 12px 12px" : "4px 12px 12px 12px", maxWidth: "85%", fontSize: 12, lineHeight: 1.5, whiteSpace: "pre-wrap" }}>
                {msg.text}
              </div>
            ))}
            {isTyping && (
              <div style={{ alignSelf: "flex-start", background: "rgba(255,255,255,0.06)", padding: "10px 14px", borderRadius: "4px 12px 12px 12px", fontSize: 12, color: "#6b7280" }}>Escribiendo...</div>
            )}
          </div>
          <div style={{ padding: "12px", borderTop: "1px solid rgba(255,255,255,0.06)", display: "flex", gap: 8 }}>
            <input
              value={chatInput}
              onChange={e => setChatInput(e.target.value)}
              onKeyDown={e => e.key === "Enter" && handleSendChat()}
              placeholder="Escribe un mensaje..."
              style={{ flex: 1, background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 8, padding: "8px 12px", color: "#e5e7eb", fontSize: 12, outline: "none", fontFamily: "'DM Sans', sans-serif" }}
            />
            <button onClick={handleSendChat} style={{ background: "linear-gradient(135deg, #3b82f6, #8b5cf6)", border: "none", color: "white", padding: "8px 16px", borderRadius: 8, fontSize: 12, fontWeight: 600, cursor: "pointer" }}>Enviar</button>
          </div>
        </div>
      )}
    </div>
  );
}
