import CardNovedad from "./CardNovedad";

import { theme } from "../layout/theme";



// ==============================================
// 🚀 COMPONENTE
// ==============================================

function ListaNovedades({ 
  
  novedades,

  refrescarOT

}) 

{
  

  // ==========================================
  // 📌 SOLO EJECUTADAS
  // ==========================================

  const novedadesEjecutadas =
    novedades.filter(

      (n) =>
        n.estado_novedad ===
        "ejecutado"

    );



  // ==========================================
  // 📌 ORDEN
  // ==========================================

  const novedadesOrdenadas =
    [...novedadesEjecutadas].sort(

      (a, b) => {

        return new Date(
          b.created_at
        ) - new Date(a.created_at);

      }

    );



  // ==========================================
  // 📱 RESPONSIVE
  // ==========================================

  const mobile =
    window.innerWidth <
    theme.responsive.mobile;



  // ==========================================
  // 🎨 STYLES
  // ==========================================

  const container = {

    display: "flex",

    flexDirection: "column",

    gap: 18
  };



  const header = {

    marginBottom:
      mobile ? 10 : 18
  };



  const titulo = {

    fontSize:
      mobile
        ? theme.fonts.titleSM
        : theme.fonts.titleLG,

    fontWeight: 800,

    color:
      theme.colors.text,

    marginBottom: 6,

    textAlign: "center"
  };



  const subtitulo = {

    color:
      theme.colors.textSoft,

    textAlign: "center",

    fontSize:
      mobile
        ? theme.fonts.bodySM
        : theme.fonts.bodyMD,

    lineHeight: 1.5
  };



  const emptyCard = {

    background:
      theme.colors.white,

    borderRadius:
      theme.radius.xl,

    padding:
      mobile ? 22 : 30,

    textAlign: "center",

    color:
      theme.colors.textSoft,

    fontSize:
      mobile
        ? theme.fonts.bodySM
        : theme.fonts.bodyMD,

    boxShadow:
      theme.shadows.card
  };



  // ==========================================
  // 🚀 UI
  // ==========================================

  return (

    <div style={container}>

      {/* ======================================
          HEADER
      ====================================== */}

      <div style={header}>

        <h2 style={titulo}>

          📋 Novedades de la OT

        </h2>

        <div style={subtitulo}>

          Registro técnico de novedades ejecutadas durante la intervención

        </div>

      </div>



      {/* ======================================
          LISTA EJECUTADAS
      ====================================== */}

      {novedadesOrdenadas.length > 0 ? (

        novedadesOrdenadas.map(

          (novedad) => (

            <CardNovedad

              key={novedad.id}

              novedad={novedad}

              refrescarOT={refrescarOT}

            />

          )

        )

      ) : (

        <div style={emptyCard}>

          No hay novedades ejecutadas

        </div>

      )}

    </div>

  );

}
export default ListaNovedades;