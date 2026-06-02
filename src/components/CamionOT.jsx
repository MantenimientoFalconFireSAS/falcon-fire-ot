import { useEffect, useState } from "react";

import { supabase } from "../supabaseClient";

import { theme } from "./layout/theme";



function CamionOT({ 
  ot,
  refrescarOT
  }) 
 {  
 
    {
     console.log(
     "TIPO refrescarOT:",
      typeof refrescarOT
     );

    
    }
  // ============================================
  // 📱 RESPONSIVE
  // ============================================

  const mobile =
    window.innerWidth <
    theme.responsive.mobile;



  // ============================================
  // 🎯 STATES
  // ============================================

  const [datos, setDatos] = useState({

    odometro: "",

    horas_motor: "",

    horas_bomba: "",

    tipos_mantenimiento: []
  });



  // ============================================
  // 🚀 INIT
  // ============================================

  useEffect(() => {

    if (ot) {

      setDatos({

        odometro:
          ot.odometro || "",

        horas_motor:
          ot.horas_motor || "",

        horas_bomba:
          ot.horas_bomba || "",

        tipos_mantenimiento:
          ot.tipos_mantenimiento || []
      });
    }

  }, [ot]);



  // ============================================
  // 💾 AUTOGUARDADO
  // ============================================

  useEffect(() => {

    if (!ot?.id) return;

    const timeout = setTimeout(() => {

      guardarDatos();

    }, 1000);

    return () => clearTimeout(timeout);

  }, [datos]);


// ============================================
// 💾 GUARDAR DATOS
// ============================================

const guardarDatos = async () => {

  console.log("GUARDANDO:", datos);
  console.log("OT ID:", ot?.id);

  const { error } = await supabase
    .from("ordenes_trabajo")
    .update({

      odometro:
        datos.odometro,

      horas_motor:
        datos.horas_motor,

      horas_bomba:
        datos.horas_bomba,

      tipos_mantenimiento:
        datos.tipos_mantenimiento

    })
    .eq("id", ot.id);

  if (error) {

    console.error(
      "Error guardando:",
      error
    );

  } else {

    console.log(
      "Datos guardados:",
      datos
    );
    await refrescarOT();

  }



};
  // ============================================
  // 🔧 HANDLE INPUT
  // ============================================

  const handleChange = (
    campo,
    valor
  ) => {

    setDatos((prev) => ({

      ...prev,

      [campo]: valor

    }));
  };



  // ============================================
  // ☑️ CHECKBOX
  // ============================================

  const toggleMantenimiento = (
    tipo
  ) => {

    let nuevos = [
      ...datos.tipos_mantenimiento
    ];

    if (
      nuevos.includes(tipo)
    ) {

      nuevos =
        nuevos.filter(
          (t) => t !== tipo
        );

    } else {

      nuevos.push(tipo);
    }

    setDatos((prev) => ({

      ...prev,

      tipos_mantenimiento:
        nuevos

    }));
  };



  // ============================================
  // 🎨 STYLES
  // ============================================

  const card = {

    background:
      theme.colors.cardBackground,

    borderRadius:
      theme.radius.lg,

    padding:
      mobile
        ? theme.spacing.md
        : theme.spacing.lg,

    marginBottom:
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



  const subtitulo = {

    color:
      theme.colors.text,

    fontWeight: 700,

    marginBottom:
      theme.spacing.lg,

    textAlign: "center",

    fontSize:
      mobile
        ? theme.fonts.bodyLG
        : theme.fonts.titleSM
  };



  const filaInput = {

    display: "grid",

    gridTemplateColumns:
      mobile
        ? "1fr"
        : "240px 1fr",

    alignItems: "center",

    gap:
      mobile
        ? 8
        : 18,

    marginBottom:
      theme.spacing.md
  };



  const label = {

    color:
      theme.colors.text,

    fontWeight: 700,

    fontSize:
      mobile
        ? theme.fonts.bodySM
        : theme.fonts.bodyMD
  };



  const input = {

    width: "100%",

    padding:
      mobile
        ? "12px 14px"
        : "14px 16px",

    borderRadius:
      theme.radius.md,

    border:
      `1px solid ${theme.colors.border}`,

    background:
      theme.colors.inputBackground,

    fontSize:
      mobile
        ? theme.fonts.bodySM
        : theme.fonts.bodyMD,

    outline: "none",

    color:
      theme.colors.text,

    boxSizing: "border-box"
  };



  const mantenimientoGrid = {

    display: "grid",

    gridTemplateColumns:
      mobile
        ? "1fr"
        : "repeat(2, 1fr)",

    gap:
      theme.spacing.sm
  };



  const checkboxCard = (
    activo
  ) => ({

    display: "flex",

    alignItems: "center",

    gap: 12,

    padding:
      mobile
        ? "14px 16px"
        : "16px 18px",

    borderRadius:
      theme.radius.md,

    border:
      activo
        ? `2px solid ${theme.colors.primary}`
        : `1px solid ${theme.colors.border}`,

    background:
      activo
        ? "#eff6ff"
        : "#f8fafc",

    cursor: "pointer",

    transition: "0.2s"
  });



  // ============================================
  // 🚀 RENDER
  // ============================================

  return (

    <div>

      {/* ===================================== */}
      {/* 🚒 INFORMACIÓN VEHÍCULO */}
      {/* ===================================== */}

      <div style={card}>

        <h2 style={titulo}>
          🚒 Información del vehículo
        </h2>

        <div
          style={{
            display: "flex",

            flexDirection: "column",

            gap:
              theme.spacing.md
          }}
        >

          {/* VEHICULO */}
          <div style={filaInput}>

            <div style={label}>
              Vehículo
            </div>

            <div style={input}>
              {
                ot?.vehiculos?.nombre
                || "-"
              }
            </div>

          </div>



          {/* UBICACION */}
          <div style={filaInput}>

            <div style={label}>
              Ubicación
            </div>

            <div style={input}>
              {
                ot?.ubicaciones?.nombre
                || "-"
              }
            </div>

          </div>



          {/* PROYECTO */}
          <div style={filaInput}>

            <div style={label}>
              Proyecto
            </div>

            <div style={input}>
              {
                ot?.proyectos?.nombre
                || "-"
              }
            </div>

          </div>

        </div>

      </div>



      {/* ===================================== */}
      {/* 🔧 DATOS OPERATIVOS */}
      {/* ===================================== */}

      <div style={card}>

        <h3 style={subtitulo}>
          🔧 Datos operativos
        </h3>



        {/* ODÓMETRO */}
        <div style={filaInput}>

          <label style={label}>
            Odómetro
          </label>

          <input
            type="number"

            value={datos.odometro}

            onChange={(e) =>
              handleChange(
                "odometro",
                e.target.value
              )
            }

            style={input}
          />

        </div>



        {/* HORAS MOTOR */}
        <div style={filaInput}>

          <label style={label}>
            Total horas motor
          </label>

          <input
            type="number"

            value={datos.horas_motor}

            onChange={(e) =>
              handleChange(
                "horas_motor",
                e.target.value
              )
            }

            style={input}
          />

        </div>



        {/* HORAS BOMBA */}
        <div style={filaInput}>

          <label style={label}>
            Total horas bomba
          </label>

          <input
            type="number"

            value={datos.horas_bomba}

            onChange={(e) =>
              handleChange(
                "horas_bomba",
                e.target.value
              )
            }

            style={input}
          />

        </div>

      </div>



      {/* ===================================== */}
      {/* 🛠️ TIPO MANTENIMIENTO */}
      {/* ===================================== */}

      <div style={card}>

        <h3 style={subtitulo}>
          🛠️ Tipo de mantenimiento
        </h3>



        <div style={mantenimientoGrid}>

          {[
            "Mantenimiento preventivo",
            "Mantenimiento correctivo",
            "Garantía",
            "Puesta en marcha",
            "Comisionamiento",
            "Entrenamiento"
          ].map((tipo) => {

            const activo =
              datos
                .tipos_mantenimiento
                .includes(tipo);

            return (

              <div
                key={tipo}

                onClick={() =>
                  toggleMantenimiento(tipo)
                }

                style={
                  checkboxCard(activo)
                }
              >

                <input
                  type="checkbox"

                  checked={activo}

                  readOnly
                />

                <div
                  style={{
                    color:
                      theme.colors.text,

                    fontSize:
                      mobile
                        ? theme.fonts.bodySM
                        : theme.fonts.bodyMD,

                    fontWeight: 500
                  }}
                >
                  {tipo}
                </div>

              </div>

            );
          })}

        </div>

      </div>

    </div>
 
    );
}
export default CamionOT;