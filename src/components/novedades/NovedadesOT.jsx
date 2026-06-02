import { useEffect, useState } from "react";

import { supabase } from "../../supabaseClient";

import ListaNovedades from "./ListaNovedades";

import PendientesGlobales from "./PendientesGlobales";

import { theme } from "../layout/theme";



// ==============================================
// 🚀 COMPONENTE
// ==============================================

function NovedadesOT({ ot }) {

  // ==========================================
  // 📦 STATES
  // ==========================================

  const [novedades, setNovedades] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  const [tituloRapido, setTituloRapido] =
    useState("");

  const [creando, setCreando] =
    useState(false);



  // ==========================================
  // 🚀 INIT
  // ==========================================

  useEffect(() => {

    if (ot?.id) {

      obtenerNovedades();

    }

  }, [ot]);



  // ==========================================
  // 📋 OBTENER NOVEDADES
  // ==========================================

  const obtenerNovedades = async () => {

    setLoading(true);

    const { data, error } = await supabase

      .from("novedades_ot")

      .select("*")

      .eq(
        "orden_trabajo_id",
        ot.id
      )

      .order("created_at", {

        ascending: false
      });

    if (error) {

      console.error(error);

    } else {

      setNovedades(data || []);

    }

    setLoading(false);
  };



  // ==========================================
  // ➕ CREAR NOVEDAD
  // ==========================================

  const crearNovedad = async () => {

    if (!tituloRapido.trim()) {

      alert(
        "Debes escribir una descripción inicial"
      );

      return;
    }

    try {

      setCreando(true);

      const { error } = await supabase

        .from("novedades_ot")

        .insert([

          {

            orden_trabajo_id:
              ot.id,

            vehiculo_id:
              ot.vehiculo_id,

            // ✅ SOLO TITULO
            titulo:
              tituloRapido,

            // ✅ VACÍO
            descripcion: "",

            sistema: "",

            subsistema: "",

            categoria: "",

            accion_realizada: "",

            observaciones: "",

            estado_novedad:
              "ejecutado"
          }

        ]);

      if (error) {

        console.error(error);

        alert(
          "Error creando novedad"
        );

        setCreando(false);

        return;
      }

      // ✅ LIMPIAR INPUT
      setTituloRapido("");

      // ✅ RECARGAR NOVEDADES
      await obtenerNovedades();

      setCreando(false);



      // ✅ BAJAR AUTOMÁTICAMENTE
      setTimeout(() => {

        const seccion =
          document.getElementById(
            "novedades-ot"
          );

        if (seccion) {

          seccion.scrollIntoView({

            behavior: "smooth",

            block: "start"
          });

        }

      }, 300);

    } catch (err) {

      console.error(err);

      setCreando(false);

    }
  };



  // ==========================================
  // 🚀 UI
  // ==========================================

  return (

    <div style={container}>

      {/* ======================================
          PENDIENTES
      ====================================== */}

      <PendientesGlobales

        vehiculoId={ot.vehiculo_id}

        otActual={ot.id}

      />



      {/* ======================================
          NUEVA NOVEDAD
      ====================================== */}

      <div style={cardNueva}>

        <h2 style={titulo}>

          ➕ Nueva novedad

        </h2>



        <p style={subtitulo}>

          Registrar hallazgo,
          actividad o novedad
          detectada durante la
          intervención técnica

        </p>



        <div style={rowNueva}>

          {/* INPUT */}
          <input

            type="text"

            placeholder="
Descripción inicial de la novedad
            "

            value={tituloRapido}

            onChange={(e) =>
              setTituloRapido(
                e.target.value
              )
            }

            style={inputNueva}

          />



          {/* BOTON */}
          <button

            onClick={crearNovedad}

            style={btnNueva}

          >

            {
              creando
                ? "Creando..."
                : "Agregar"
            }

          </button>

        </div>

      </div>



      {/* ======================================
          NOVEDADES OT
      ====================================== */}

      <div id="novedades-ot">

        {loading ? (

          <div style={loadingCard}>

            Cargando novedades...

          </div>

        ) : (

          <ListaNovedades

            novedades={novedades}

          />

        )}

      </div>

    </div>

  );

}



// ==============================================
// 🎨 ESTILOS
// ==============================================

const container = {

  display: "flex",

  flexDirection: "column",

  gap: 24
};



const cardNueva = {

  background:
    theme.colors.white,

  borderRadius:
    theme.radius.xl,

  padding: 28,

  boxShadow:
    theme.shadows.card
};



const titulo = {

  fontSize:
    theme.fonts.titleLG,

  fontWeight: 800,

  color:
    theme.colors.text,

  marginBottom: 10,

  textAlign: "center"
};



const subtitulo = {

  color:
    theme.colors.textSoft,

  lineHeight: 1.6,

  marginBottom: 22,

  fontSize:
    theme.fonts.bodyMD,

  textAlign: "center"
};



const rowNueva = {

  display: "flex",

  gap: 14,

  flexWrap: "wrap",

  alignItems: "center"
};



const inputNueva = {

  flex: 1,

  minWidth: 260,

  padding: "15px 18px",

  borderRadius:
    theme.radius.md,

  border:
    `1px solid ${theme.colors.border}`,

  fontSize:
    theme.fonts.bodyMD,

  outline: "none",

  fontFamily:
    theme.fonts.family
};



const btnNueva = {

  background:
    theme.colors.primary,

  color: "#ffffff",

  border: "none",

  padding: "15px 24px",

  borderRadius:
    theme.radius.md,

  cursor: "pointer",

  fontWeight: 700,

  fontSize:
    theme.fonts.bodyMD,

  minWidth: 120
};



const loadingCard = {

  background:
    theme.colors.white,

  padding: 28,

  borderRadius:
    theme.radius.xl,

  color:
    theme.colors.textSoft
};



export default NovedadesOT;