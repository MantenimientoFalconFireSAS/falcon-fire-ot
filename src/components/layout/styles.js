// ==============================================
// 🎨 CARD GENERAL
// ==============================================

export const card = {

  background: "#ffffff",

  borderRadius: 24,

  padding: 20,

  marginBottom: 20,

  boxShadow: "0 2px 10px rgba(0,0,0,0.04)",

  borderLeft: "6px solid #ef4444"

};


// ==============================================
// 🧭 HEADER
// ==============================================

export const header = {

  display: "flex",

  justifyContent: "space-between",

  alignItems: "flex-start",

  gap: 15,

  marginBottom: 15

};


export const titulo = {

  fontSize: 26,

  fontWeight: 800,

  color: "#0f172a",

  lineHeight: 1.1,

  marginBottom: 6

};


export const subtitulo = {

  color: "#64748b",

  fontSize: 15

};


// ==============================================
// 🚦 BADGES
// ==============================================

export const badgePendiente = {

  background: "#ef4444",

  color: "#ffffff",

  padding: "10px 16px",

  borderRadius: 999,

  fontWeight: 700,

  fontSize: 14,

  textTransform: "capitalize"

};


export const badgeSeguimiento = {

  background: "#f59e0b",

  color: "#ffffff",

  padding: "10px 16px",

  borderRadius: 999,

  fontWeight: 700,

  fontSize: 14,

  textTransform: "capitalize"

};


export const badgeEjecutado = {

  background: "#10b981",

  color: "#ffffff",

  padding: "10px 16px",

  borderRadius: 999,

  fontWeight: 700,

  fontSize: 14,

  textTransform: "capitalize"

};


// ==============================================
// 🔘 BOTONES
// ==============================================

export const botonesVerticales = {

  display: "flex",

  flexDirection: "column",

  gap: 10,

  marginBottom: 20

};


export const btnExpandir = {

  background: "#2563eb",

  color: "#ffffff",

  border: "none",

  padding: "14px 18px",

  borderRadius: 14,

  fontWeight: 700,

  cursor: "pointer",

  fontSize: 15

};


export const btnEvidencias = {

  background: "#0f172a",

  color: "#ffffff",

  border: "none",

  padding: "14px 18px",

  borderRadius: 14,

  fontWeight: 700,

  cursor: "pointer",

  fontSize: 15

};


// ==============================================
// 📦 BLOQUES
// ==============================================

export const bloque = {

  background: "#f8fafc",

  borderRadius: 18,

  padding: 16

};


export const label = {

  display: "block",

  marginBottom: 10,

  color: "#64748b",

  fontWeight: 700,

  fontSize: 15,

  textAlign: "center"

};


// ==============================================
// 🧱 GRIDS
// ==============================================

export const grid3 = {

  display: "grid",

  gridTemplateColumns: "1fr 1fr 1fr",

  gap: 16,

  marginBottom: 16

};


export const grid1 = {

  display: "grid",

  gridTemplateColumns: "1fr",

  gap: 16,

  marginBottom: 16

};


// ==============================================
// ✍ INPUTS
// ==============================================

export const input = {

  width: "100%",

  background: "#3f3f46",

  color: "#ffffff",

  border: "none",

  borderRadius: 14,

  padding: 14,

  fontSize: 15,

  outline: "none",

  boxSizing: "border-box"

};


export const textarea = {

  width: "100%",

  minHeight: 85,

  background: "#3f3f46",

  color: "#ffffff",

  border: "none",

  borderRadius: 14,

  padding: 14,

  fontSize: 15,

  outline: "none",

  resize: "vertical",

  boxSizing: "border-box",

  lineHeight: 1.4

};


// ==============================================
// 🚦 ESTADO NOVEDAD
// ==============================================

export const estadosRow = {

  display: "grid",

  gridTemplateColumns: "1fr 1fr 1fr",

  gap: 12,

  marginTop: 10

};


export const estadoBox = {

  borderRadius: 16,

  padding: 14,

  display: "flex",

  alignItems: "center",

  justifyContent: "center",

  gap: 8,

  cursor: "pointer",

  fontWeight: 700,

  fontSize: 15,

  transition: "0.2s"

};


// 🔴 PENDIENTE

export const estadoPendiente = {

  background: "#fee2e2",

  color: "#dc2626",

  border: "2px solid #ef4444"

};


// 🟡 SEGUIMIENTO

export const estadoSeguimiento = {

  background: "#fef3c7",

  color: "#d97706",

  border: "2px solid #f59e0b"

};


// 🟢 EJECUTADO

export const estadoEjecutado = {

  background: "#dcfce7",

  color: "#16a34a",

  border: "2px solid #10b981"

};


// ==============================================
// 📸 EVIDENCIAS
// ==============================================

export const evidenciasBox = {

  marginTop: 20,

  background: "#f8fafc",

  borderRadius: 20,

  padding: 20

};


export const btnAgregarFoto = {

  background: "#2563eb",

  color: "#ffffff",

  border: "none",

  padding: "14px 20px",

  borderRadius: 14,

  fontWeight: 700,

  cursor: "pointer",

  marginBottom: 20,

  display: "inline-block"

};


export const fotoCard = {

  background: "#ffffff",

  borderRadius: 18,

  padding: 14,

  marginBottom: 14,

  boxShadow: "0 2px 8px rgba(0,0,0,0.04)"

};


export const fotoPreview = {

  width: "100%",

  borderRadius: 14,

  marginBottom: 10

};


// ==============================================
// 📱 RESPONSIVE
// ==============================================

export const mobileGrid = window.innerWidth < 768

  ? {

      display: "grid",

      gridTemplateColumns: "1fr",

      gap: 16,

      marginBottom: 16

    }

  : grid3;