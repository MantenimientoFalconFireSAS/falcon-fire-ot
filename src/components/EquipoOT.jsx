import { theme } from "./layout/theme";



function EquipoOT({ tecnicosOT }) {

  // ============================================
  // 📱 RESPONSIVE
  // ============================================

  const mobile =
    window.innerWidth <
    theme.responsive.mobile;



  // ============================================
  // 🎨 STYLES
  // ============================================

  const container = {

    background:
      theme.colors.cardBackground,

    borderRadius:
      theme.radius.lg,

    padding:
      mobile
        ? theme.spacing.md
        : theme.spacing.lg,

    boxShadow:
      theme.shadows.card
  };



  const titulo = {

    textAlign: "center",

    marginBottom:
      mobile
        ? theme.spacing.md
        : theme.spacing.lg,

    color:
      theme.colors.text,

    fontSize:
      mobile
        ? theme.fonts.titleSM
        : theme.fonts.titleMD,

    fontWeight: 800
  };



  const lista = {

    display: "flex",

    flexDirection: "column",

    gap:
      mobile
        ? theme.spacing.sm
        : theme.spacing.md
  };



  const cardTecnico = {

    display: "flex",

    alignItems: "center",

    gap:
      mobile
        ? theme.spacing.sm
        : theme.spacing.md,

    background:
      "#f8fafc",

    border:
      `1px solid ${theme.colors.border}`,

    borderRadius:
      theme.radius.md,

    padding:
      mobile
        ? 14
        : 18,

    boxShadow:
      theme.shadows.soft
  };



  const foto = {

    width:
      mobile ? 64 : 74,

    height:
      mobile ? 64 : 74,

    borderRadius:
      theme.radius.circle,

    objectFit: "cover",

    border:
      `3px solid ${theme.colors.primary}`,

    background:
      theme.colors.white,

    flexShrink: 0
  };



  const info = {

    display: "flex",

    flexDirection: "column",

    justifyContent: "center"
  };



  const nombre = {

    margin: 0,

    color:
      theme.colors.text,

    fontWeight: 700,

    fontSize:
      mobile
        ? theme.fonts.bodyMD
        : theme.fonts.bodyLG,

    lineHeight: 1.2
  };



  const cargo = {

    marginTop: 4,

    color:
      theme.colors.textSoft,

    fontSize:
      mobile
        ? theme.fonts.bodySM
        : theme.fonts.bodyMD,

    fontWeight: 500
  };



  // ============================================
  // 🚀 RENDER
  // ============================================

  return (

    <div style={container}>

      {/* TITULO */}
      <h2 style={titulo}>
        👨‍🔧 Equipo de trabajo
      </h2>



      {/* LISTA TECNICOS */}
      <div style={lista}>

        {
          tecnicosOT.map((item) => {

            const tecnico =
              item.tecnicos;

            return (

              <div
                key={item.id}
                style={cardTecnico}
              >

                {/* FOTO */}
                <img

                  src={
                    tecnico?.foto_url
                      ? tecnico.foto_url
                      : "https://placehold.co/200x200?text=Tecnico"
                  }

                  alt={
                    tecnico?.nombre
                    || "Tecnico"
                  }

                  style={foto}
                />



                {/* INFO */}
                <div style={info}>

                  {/* NOMBRE */}
                  <h3 style={nombre}>
                    {
                      tecnico?.nombre
                      || "Sin nombre"
                    }
                  </h3>



                  {/* CARGO */}
                  <div style={cargo}>
                    {
                      tecnico?.cargo
                      || "Técnico de mantenimiento"
                    }
                  </div>

                </div>

              </div>

            );
          })
        }

      </div>

    </div>
  );
}

export default EquipoOT;