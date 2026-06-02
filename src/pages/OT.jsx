import { useEffect, useState } from "react";

import { useNavigate, useParams } from "react-router-dom";

import { supabase } from "../supabaseClient";

import EquipoOT from "../components/EquipoOT";
import CamionOT from "../components/CamionOT";
// import ActasOT from "../components/ActasOT";
// import LegalizacionOT from "../components/LegalizacionOT";
// import CerrarOT from "../components/CerrarOT";

import NovedadesOT from "../components/novedades/NovedadesOT";

import { theme } from "../components/layout/theme";



function OT({ usuario }) {

  // ============================================
  // 📱 RESPONSIVE
  // ============================================

  const mobile =
    window.innerWidth <
    theme.responsive.mobile;



  // ============================================
  // 🎯 STATES
  // ============================================

  const [ot, setOt] = useState(null);

  const [tecnicosOT, setTecnicosOT] =
    useState([]);

  const [seccionActiva, setSeccionActiva] =
    useState("equipo");



  // ============================================
  // 🚀 ROUTER
  // ============================================

  const navigate = useNavigate();

  const { id } = useParams();

  console.log("ID OT:", id);

  console.log(
  "PATH:",
  window.location.pathname
  );



  // ============================================
  // 🚀 INIT
  // ============================================

  useEffect(() => {

    if (!id) return;

    obtenerOT();

    obtenerTecnicos();

  }, [id]);




  // ============================================
  // 📦 OBTENER OT
  // ============================================

  const obtenerOT = async () => {

    if (!id) return;

    const { data, error } = await supabase
      .from("ordenes_trabajo")
      .select(`
        *,
        paises:pais_id (
          pais
        ),
        proyectos:proyecto_id (
          nombre
        ),
        ubicaciones:ubicacion_id (
          nombre
        ),
        vehiculos:vehiculo_id (
          nombre
        )
      `)
      .eq("id", id)
      .single();

    if (error) {

      console.error(
        "Error OT:",
        error
      );

    } else {

      setOt(data);
    }
  };




  // ============================================
  // 👷 OBTENER TÉCNICOS
  // ============================================

  const obtenerTecnicos = async () => {

    if (!id) return;

    const { data, error } = await supabase
      .from("ot_tecnicos")
      .select(`
        *,
        tecnicos (*)
      `)
      .eq("orden_trabajo_id", id);

    if (error) {

      console.error(
        "Error técnicos:",
        error
      );

    } else {

      setTecnicosOT(data || []);
    }
  };




  // ============================================
  // 🔒 CERRAR SESIÓN
  // ============================================

  const cerrarSesion = async () => {

    await supabase.auth.signOut();

    navigate("/");
  };




  // ============================================
  // ⏳ LOADING
  // ============================================

  if (!ot) {

    return (

      <div
        style={{
          minHeight: "100vh",

          background:
            theme.colors.background,

          display: "flex",

          alignItems: "center",

          justifyContent: "center",

          color:
            theme.colors.text,

          fontSize:
            theme.fonts.bodyLG,

          fontWeight: 700,

          fontFamily:
            theme.fonts.family
        }}
      >
        Cargando OT...
      </div>

    );
  }




  // ============================================
  // 🎨 BOTÓN MENÚ
  // ============================================

  const botonMenu = (activo) => ({

    background: activo
      ? theme.colors.tabActive
      : theme.colors.cardBackground,

    color: activo
      ? "#ffffff"
      : theme.colors.tabInactive,

    border: activo
      ? "none"
      : `1px solid ${theme.colors.border}`,

    borderRadius:
      theme.radius.md,

    padding: mobile
      ? "12px 16px"
      : "14px 20px",

    fontWeight: 700,

    cursor: "pointer",

    fontSize: mobile
      ? theme.fonts.bodySM
      : theme.fonts.bodyMD,

    transition: "0.2s",

    minWidth: mobile
      ? 100
      : 120,

    boxShadow:
      theme.shadows.soft
  });



      console.log(
       "TIPO obtenerOT:",
        typeof obtenerOT
      );

      
  // ============================================
  // 🚀 RENDER
  // ============================================

  return (

    <div
      style={{
        minHeight: "100vh",

        background:
          theme.colors.background,

        padding:
          mobile
            ? theme.spacing.sm
            : theme.spacing.lg,

        fontFamily:
          theme.fonts.family
      }}
    >

      {/* CONTAINER */}
      <div
        style={{
          maxWidth: 1180,

          margin: "0 auto"
        }}
      >

        {/* HEADER SUPERIOR */}
        <div
          style={{
            display: "flex",

            justifyContent: "flex-end",

            marginBottom:
              mobile
                ? theme.spacing.md
                : theme.spacing.lg
          }}
        >

          <button
            onClick={cerrarSesion}
            style={{
              background:
                theme.colors.danger,

              color: "#fff",

              border: "none",

              padding:
                mobile
                  ? "10px 14px"
                  : "12px 18px",

              borderRadius:
                theme.radius.sm,

              fontWeight: 700,

              cursor: "pointer",

              fontSize:
                mobile
                  ? theme.fonts.bodySM
                  : theme.fonts.bodyMD
            }}
          >
            Cerrar sesión
          </button>

        </div>



        {/* HEADER OT */}
        <div
          style={{
            background:
              theme.colors.cardBackground,

            borderRadius:
              theme.radius.lg,

            padding:
              mobile
                ? 20
                : 32,

            marginBottom:
              mobile
                ? 24
                : 34,

            boxShadow:
              theme.shadows.card
          }}
        >

          {/* TITULO */}
          <h1
            style={{
              margin: 0,

              color:
                theme.colors.text,

              fontSize:
                mobile
                  ? theme.fonts.titleMD
                  : theme.fonts.titleLG,

              fontWeight: 800,

              marginBottom: 18,

              textAlign: "center"
            }}
          >
            Orden de Trabajo #{ot.codigo}
          </h1>



          {/* INFO OT */}
          <div
            style={{
              display: "grid",

              gridTemplateColumns:
                mobile
                  ? "1fr"
                  : "repeat(4, 1fr)",

              gap:
                mobile
                  ? 12
                  : 18
            }}
          >

            {/* PAIS */}
            <div
              style={{
                background:
                  "#f8fafc",

                border:
                  `1px solid ${theme.colors.border}`,

                borderRadius:
                  theme.radius.md,

                padding: 14
              }}
            >

              <div
                style={{
                  fontSize:
                    theme.fonts.bodySM,

                  color:
                    theme.colors.textSoft,

                  marginBottom: 4
                }}
              >
                🌎 País
              </div>

              <div
                style={{
                  fontWeight: 700,

                  color:
                    theme.colors.text,

                  fontSize:
                    theme.fonts.bodyMD
                }}
              >
                {ot.paises?.pais || "-"}
              </div>

            </div>



            {/* PROYECTO */}
            <div
              style={{
                background:
                  "#f8fafc",

                border:
                  `1px solid ${theme.colors.border}`,

                borderRadius:
                  theme.radius.md,

                padding: 14
              }}
            >

              <div
                style={{
                  fontSize:
                    theme.fonts.bodySM,

                  color:
                    theme.colors.textSoft,

                  marginBottom: 4
                }}
              >
                📁 Proyecto
              </div>

              <div
                style={{
                  fontWeight: 700,

                  color:
                    theme.colors.text,

                  fontSize:
                    theme.fonts.bodyMD
                }}
              >
                {ot.proyectos?.nombre || "-"}
              </div>

            </div>



            {/* UBICACION */}
            <div
              style={{
                background:
                  "#f8fafc",

                border:
                  `1px solid ${theme.colors.border}`,

                borderRadius:
                  theme.radius.md,

                padding: 14
              }}
            >

              <div
                style={{
                  fontSize:
                    theme.fonts.bodySM,

                  color:
                    theme.colors.textSoft,

                  marginBottom: 4
                }}
              >
                📍 Ciudad
              </div>

              <div
                style={{
                  fontWeight: 700,

                  color:
                    theme.colors.text,

                  fontSize:
                    theme.fonts.bodyMD
                }}
              >
                {ot.ubicaciones?.nombre || "-"}
              </div>

            </div>



            {/* VEHICULO */}
            <div
              style={{
                background:
                  "#f8fafc",

                border:
                  `1px solid ${theme.colors.border}`,

                borderRadius:
                  theme.radius.md,

                padding: 14
              }}
            >

              <div
                style={{
                  fontSize:
                    theme.fonts.bodySM,

                  color:
                    theme.colors.textSoft,

                  marginBottom: 4
                }}
              >
                🚒 Vehículo
              </div>

              <div
                style={{
                  fontWeight: 700,

                  color:
                    theme.colors.text,

                  fontSize:
                    theme.fonts.bodyMD
                }}
              >
                {ot.vehiculos?.nombre || "-"}
              </div>

            </div>

          </div>

        </div>



        {/* MENÚ */}
        <div
          style={{
            display: "flex",

            gap:
              mobile ? 8 : 12,

            justifyContent: "center",

            flexWrap: "wrap",

            marginBottom:
              mobile
                ? 20
                : 34
          }}
        >

          <button
            style={botonMenu(
              seccionActiva === "equipo"
            )}
            onClick={() =>
              setSeccionActiva("equipo")
            }
          >
            Equipo
          </button>



          <button
            style={botonMenu(
              seccionActiva === "camion"
            )}
            onClick={() =>
              setSeccionActiva("camion")
            }
          >
            Camión
          </button>



          <button
            style={botonMenu(
              seccionActiva === "novedades"
            )}
            onClick={() =>
              setSeccionActiva("novedades")
            }
          >
            Novedades
          </button>



          <button
            style={botonMenu(
              seccionActiva === "legalizacion"
            )}
            onClick={() =>
              setSeccionActiva("legalizacion")
            }
          >
            Legalización
          </button>



          <button
            style={botonMenu(
              seccionActiva === "actas"
            )}
            onClick={() =>
              setSeccionActiva("actas")
            }
          >
            Actas
          </button>



          <button
            style={botonMenu(
              seccionActiva === "cerrar"
            )}
            onClick={() =>
              setSeccionActiva("cerrar")
            }
          >
            Cerrar OT
          </button>

        </div>



        {/* CONTENIDO */}
        <div>

          {
            seccionActiva === "equipo" && (

              <EquipoOT
                ot={ot}
                tecnicosOT={tecnicosOT}
              />

            )
          }



          {
            seccionActiva === "camion" && (

              <CamionOT ot={ot}
              refrescarOT={obtenerOT}
              />

            )
          }



          {
            seccionActiva === "novedades" && (

              <NovedadesOT
                ot={ot}
                usuario={usuario}
                refrescarOT={obtenerOT}
              />

            )
          }

        </div>

      </div>

    </div>
  );
}

export default OT;