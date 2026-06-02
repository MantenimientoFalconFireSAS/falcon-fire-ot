import { useEffect, useState } from "react";

import { supabase } from "../../supabaseClient";

import { theme } from "../layout/theme";



// ==============================================
// 🚀 COMPONENTE
// ==============================================

function PendientesGlobales({

  vehiculoId,

  otActual

}) {

  // ==========================================
  // 📦 STATES
  // ==========================================

  const [pendientes, setPendientes] =
    useState([]);

  const [loading, setLoading] =
    useState(true);



  // ==========================================
  // 🚀 INIT
  // ==========================================

  useEffect(() => {

    if (vehiculoId) {

      obtenerPendientes();

    }

  }, [vehiculoId]);



  // ==========================================
  // 📌 CONSULTAR PENDIENTES
  // ==========================================

  const obtenerPendientes = async () => {

    setLoading(true);

    const { data, error } = await supabase

      .from("novedades_ot")

      .select("*")

      .eq(
        "vehiculo_id",
        vehiculoId
      )

      .in("estado_novedad", [

        "pendiente",

        "seguimiento"

      ])

      .order("created_at", {

        ascending: false
      });

    if (error) {

      console.error(error);

    } else {

      setPendientes(data || []);

    }

    setLoading(false);
  };



  // ==========================================
  // 🎨 COLOR ESTADO
  // ==========================================

  const obtenerColor = (
    estado
  ) => {

    if (estado === "pendiente") {

      return "#ef4444";
    }

    if (estado === "seguimiento") {

      return "#f59e0b";
    }

    return "#16a34a";
  };



  // ==========================================
  // 💾 CAMBIAR ESTADO
  // ==========================================

  const cambiarEstado = async (

    id,

    nuevoEstado

  ) => {

    const { error } = await supabase

      .from("novedades_ot")

      .update({

        estado_novedad:
          nuevoEstado

      })

      .eq("id", id);

    if (error) {

      console.error(error);

      return;
    }



    // ✅ REFRESH
    await obtenerPendientes();



    // ✅ VOLVER A NOVEDADES
    setTimeout(() => {

      const seccion =
        document.getElementById(
          "novedades"
        );

      if (seccion) {

        seccion.scrollIntoView({

          behavior: "smooth",

          block: "start"
        });

      }

      // ✅ REFRESH VISUAL
      window.location.reload();

    }, 300);

  };



  // ==========================================
  // 📱 RESPONSIVE
  // ==========================================

  const mobile =
    window.innerWidth <
    theme.responsive.mobile;



  // ==========================================
  // 🎨 STYLES
  // ==========================================

  const card = {

    background:
      theme.colors.white,

    borderRadius:
      theme.radius.lg,

    padding:
      mobile ? 18 : 22,

    marginBottom: 18,

    boxShadow:
      theme.shadows.soft
  };



  const badge = (estado) => ({

    background:
      obtenerColor(estado),

    color: "#ffffff",

    padding:
      mobile
        ? "8px 12px"
        : "10px 14px",

    borderRadius: 999,

    fontWeight: 700,

    fontSize:
      mobile
        ? theme.fonts.bodySM
        : theme.fonts.bodyMD,

    textTransform: "capitalize",

    whiteSpace: "nowrap"
  });



  const botonEstado = (
    color
  ) => ({

    border: "none",

    background: color,

    color: "#ffffff",

    borderRadius:
      theme.radius.sm,

    padding:
      mobile
        ? "10px 12px"
        : "10px 14px",

    fontWeight: 700,

    fontSize:
      mobile
        ? theme.fonts.bodySM
        : theme.fonts.bodyMD,

    cursor: "pointer",

    flex: 1
  });



  // ==========================================
  // 🚀 UI
  // ==========================================

  return (

    <div
      style={{
        marginBottom:
          mobile ? 22 : 30
      }}
    >

      {/* ======================================
          HEADER
      ====================================== */}

      <div
        style={{
          marginBottom:
            mobile ? 18 : 24
        }}
      >

        <h2
          style={{

            fontSize:
              mobile
                ? theme.fonts.titleSM
                : theme.fonts.titleLG,

            fontWeight: 800,

            marginBottom: 8,

            color:
              theme.colors.text,

            textAlign: "center"
          }}
        >

          🚨 Pendientes acumulados

        </h2>



        <div
          style={{

            textAlign: "center",

            color:
              theme.colors.textSoft,

            fontSize:
              mobile
                ? theme.fonts.bodySM
                : theme.fonts.bodyMD
          }}
        >

          Historial de novedades pendientes
          y en seguimiento del vehículo

        </div>

      </div>



      {/* ======================================
          LOADING
      ====================================== */}

      {loading && (

        <div style={card}>

          <div
            style={{
              color:
                theme.colors.textSoft
            }}
          >

            Cargando pendientes...

          </div>

        </div>

      )}



      {/* ======================================
          LISTA
      ====================================== */}

      {!loading &&
        pendientes.length > 0 && (

        pendientes.map((item) => (

          <div

            key={item.id}

            style={{

              ...card,

              borderLeft:
                `12px solid ${obtenerColor(item.estado_novedad)}`
            }}
          >

            {/* HEADER */}
            <div
              style={{

                display: "flex",

                justifyContent: "space-between",

                alignItems: "flex-start",

                gap: 16,

                flexDirection:
                  mobile
                    ? "column"
                    : "row"
              }}
            >

              {/* INFO */}
              <div
                style={{
                  flex: 1
                }}
              >

                {/* TITULO */}
                <div
                  style={{

                    fontSize:
                      mobile
                        ? theme.fonts.bodyLG
                        : 22,

                    fontWeight: 700,

                    color:
                      theme.colors.text,

                    marginBottom: 8
                  }}
                >

                  {item.titulo}

                </div>



                {/* SISTEMA */}
                <div
                  style={{

                    color:
                      theme.colors.textSoft,

                    marginBottom: 6,

                    fontSize:
                      mobile
                        ? theme.fonts.bodySM
                        : theme.fonts.bodyMD
                  }}
                >

                  {
                    item.sistema ||
                    "Sistema no definido"
                  }

                </div>



                {/* DESCRIPCION */}
                {item.descripcion && (

                  <div
                    style={{

                      marginTop: 10,

                      color:
                        "#334155",

                      lineHeight: 1.5,

                      fontSize:
                        mobile
                          ? theme.fonts.bodySM
                          : theme.fonts.bodyMD
                    }}
                  >

                    {item.descripcion}

                  </div>

                )}

              </div>



              {/* BADGE */}
              <div
                style={
                  badge(
                    item.estado_novedad
                  )
                }
              >

                {item.estado_novedad}

              </div>

            </div>



            {/* ======================================
                BOTONES
            ====================================== */}

            <div
              style={{

                display: "flex",

                gap: 10,

                marginTop: 20,

                flexDirection:
                  mobile
                    ? "column"
                    : "row"
              }}
            >

              {/* EJECUTADO */}
              <button

                style={
                  botonEstado(
                    "#16a34a"
                  )
                }

                onClick={() =>
                  cambiarEstado(
                    item.id,
                    "ejecutado"
                  )
                }
              >

                ✅ Ejecutado

              </button>



              {/* SEGUIMIENTO */}
              <button

                style={
                  botonEstado(
                    "#f59e0b"
                  )
                }

                onClick={() =>
                  cambiarEstado(
                    item.id,
                    "seguimiento"
                  )
                }
              >

                🟡 Seguimiento

              </button>



              {/* PENDIENTE */}
              <button

                style={
                  botonEstado(
                    "#ef4444"
                  )
                }

                onClick={() =>
                  cambiarEstado(
                    item.id,
                    "pendiente"
                  )
                }
              >

                🔴 Pendiente

              </button>

            </div>

          </div>

        ))

      )}



      {/* ======================================
          VACÍO
      ====================================== */}

      {!loading &&
        pendientes.length === 0 && (

        <div style={card}>

          <div
            style={{

              textAlign: "center",

              color:
                theme.colors.textSoft,

              fontSize:
                mobile
                  ? theme.fonts.bodySM
                  : theme.fonts.bodyMD
            }}
          >

            No hay pendientes acumulados

          </div>

        </div>

      )}

    </div>

  );

}

export default PendientesGlobales;