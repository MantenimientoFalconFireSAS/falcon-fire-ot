import { useState } from "react";

import { supabase } from "../../supabaseClient";

import FotosNovedad from "./FotosNovedad";

import { theme } from "../layout/theme";

import {

  card,

  header,

  subtitulo,

  botonesVerticales,

  btnExpandir,

  btnEvidencias,

  bloque,

  label,

  grid3,

  mobileGrid,

  input,

  textarea,

  estadosRow,

  estadoBox,

  estadoPendiente,

  estadoSeguimiento,

  estadoEjecutado

} from "../layout/styles";



// ===============================================
// 🎯 SISTEMAS
// ===============================================

const sistemasData = {

  "Tren Motriz y Chasis": [

    "Motor Diésel Principal",

    "Transmisión y caja de Transferencia",

    "Ejes, Suspensión y Frenos"
  ],

  "Sistema de Extinción": [

    "Bomba de Agua / Espuma",

    "Sistema Proporcionador (Dosificación)",

    "Monitores, Torretas y Bajos"
  ],

  "Sistema Eléctrico": [

    "Generación y Arranque",

    "Iluminación de Emergencia y Escena"
  ],

  "Sistema Neumático": [

    "Sistema de Aire de Chasis y Válvulas",

    "Hidráulica de Rescate y Auxiliar"
  ],

  "Control y Cabina": [

    "Electrónica Multiplexada (CanBus)",

    "Ergonomía y Habitáculo de Tripulación"
  ],

  "Carrocería": [

    "Compartimiento Cabina",

    "Compartimiento Tanques (Cuerpo Central)",

    "Compartimiento Bombas (Línea Media/Baja)",

    "Compartimiento Motor (Zona Trasera)"
  ]
};



// ===============================================
// 🎯 CATEGORÍAS
// ===============================================

const categorias = [

  "Fuga",

  "Ruido",

  "Temperatura",

  "Vibración",

  "Desgaste",

  "Daño físico",

  "Falla electrónica",

  "Corrosión",

  "Presión",

  "Operación incorrecta",

  "Otra"
];



// ===============================================
// 🚀 COMPONENTE
// ===============================================

function CardNovedad({ novedad }) {

  // ============================================
  // 📱 RESPONSIVE
  // ============================================

  const mobile =
    window.innerWidth <
    theme.responsive.mobile;



  // ============================================
  // 🎯 STATES
  // ============================================

  const [expandido, setExpandido] =
    useState(false);

  const [mostrarFotos, setMostrarFotos] =
    useState(false);

  const [guardando, setGuardando] =
    useState(false);



  // ============================================
  // 📝 FORM DATA
  // ============================================

  const [formData, setFormData] =
    useState({

      titulo:
        novedad.titulo || "",

      sistema:
        novedad.sistema || "",

      subsistema:
        novedad.subsistema || "",

      categoria:
        novedad.categoria || "",

      descripcion:
        novedad.descripcion || "",

      accion_realizada:
        novedad.accion_realizada || "",

      observaciones:
        novedad.observaciones || "",

      estado_novedad:
        novedad.estado_novedad || "ejecutado"
    });



  // ============================================
  // 💾 GUARDAR
  // ============================================

  const guardarCambios = async () => {

    try {

      setGuardando(true);

      const { error } = await supabase

        .from("novedades_ot")

        .update({

          titulo:
            formData.titulo,

          sistema:
            formData.sistema,

          subsistema:
            formData.subsistema,

          categoria:
            formData.categoria,

          descripcion:
            formData.descripcion,

          accion_realizada:
            formData.accion_realizada,

          observaciones:
            formData.observaciones,

          estado_novedad:
            formData.estado_novedad

        })

        .eq("id", novedad.id);

      if (error) {

        console.error(error);

        alert(
          "Error guardando novedad"
        );

        setGuardando(false);

        return;
      }

      setGuardando(false);



      window.location.hash =
"novedades";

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

}, 200);

    } catch (err) {

      console.error(err);

      setGuardando(false);
    } 

  };


  // ============================================
  // ❌ CANCELAR NOVEDAD
  // ============================================

  const cancelarNovedad = async () => {

    const confirmar =
      window.confirm(
        "¿Eliminar esta novedad?"
      );

    if (!confirmar) return;

    const { error } = await supabase

      .from("novedades_ot")

      .delete()

      .eq("id", novedad.id);

    if (error) {

      console.error(error);

      alert(
        "Error eliminando novedad"
      );

      return;
    }


    window.location.hash =
"novedades";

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

}, 200);

  };



  // ============================================
  // 🎨 COLOR ESTADO
  // ============================================

  const obtenerColorEstado = () => {

    if (
      formData.estado_novedad ===
      "pendiente"
    ) {

      return "#ef4444";
    }

    if (
      formData.estado_novedad ===
      "seguimiento"
    ) {

      return "#f59e0b";
    }

    if (
      formData.estado_novedad ===
      "ejecutado"
    ) {

      return "#16a34a";
    }

    return theme.colors.primary;
  };



  // ============================================
  // 🚀 UI
  // ============================================

  return (

    <div

      style={{
        ...card,

        borderLeft:
          `12px solid ${obtenerColorEstado()}`
      }}
    >

      {/* ======================================
          HEADER
      ====================================== */}

      <div style={header}>

        <div style={{ flex: 1 }}>

          {/* TITULO */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10
            }}
          >

            <div
              style={{
                fontSize: 16
              }}
            >
              ✏️
            </div>

            <input

              value={formData.titulo}

              onChange={(e) =>
                setFormData({

                  ...formData,

                  titulo:
                    e.target.value
                })
              }

              style={{
                border: "none",
                background: "transparent",
                fontSize:
                  mobile ? 20 : 26,
                fontWeight: 800,
                color:
                  theme.colors.text,
                width: "100%",
                outline: "none",
                padding: 0
              }}
            />

          </div>



          <p style={subtitulo}>

            {
              formData.sistema ||
              "Sistema no definido"
            }

          </p>

        </div>

      </div>



      {/* ======================================
          BOTONES
      ====================================== */}

      <div style={botonesVerticales}>

        <button

          style={btnExpandir}

          onClick={() =>
            setExpandido(!expandido)
          }
        >

          {
            expandido
              ? "Ocultar detalles"
              : "Expandir detalles"
          }

        </button>



        <button

          style={btnEvidencias}

          onClick={() =>
            setMostrarFotos(
              !mostrarFotos
            )
          }
        >

          📸 Tomar evidencias

        </button>

      </div>



      {/* ======================================
          FOTOS
      ====================================== */}

      {
        mostrarFotos && (

          <FotosNovedad
            novedadId={novedad.id}
          />

        )
      }



      {/* ======================================
          DETALLES
      ====================================== */}

      {
        expandido && (

          <>

            {/* GRID */}
            <div

              style={
                mobile
                  ? mobileGrid
                  : grid3
              }
            >

              {/* SISTEMA */}
              <div style={bloque}>

                <label style={label}>
                  Sistema
                </label>

                <select

                  style={input}

                  value={formData.sistema}

                  onChange={(e) =>
                    setFormData({

                      ...formData,

                      sistema:
                        e.target.value,

                      subsistema: ""
                    })
                  }
                >

                  <option value="">
                    Seleccionar
                  </option>

                  {
                    Object.keys(
                      sistemasData
                    ).map((sistema) => (

                      <option
                        key={sistema}
                        value={sistema}
                      >

                        {sistema}

                      </option>

                    ))
                  }

                </select>

              </div>



              {/* SUBSISTEMA */}
              <div style={bloque}>

                <label style={label}>
                  Subsistema
                </label>

                <select

                  style={input}

                  value={
                    formData.subsistema
                  }

                  onChange={(e) =>
                    setFormData({

                      ...formData,

                      subsistema:
                        e.target.value
                    })
                  }
                >

                  <option value="">
                    Seleccionar
                  </option>

                  {
                    formData.sistema &&

                    sistemasData[
                      formData.sistema
                    ]?.map((sub) => (

                      <option
                        key={sub}
                        value={sub}
                      >

                        {sub}

                      </option>

                    ))
                  }

                </select>

              </div>



              {/* CATEGORIA */}
              <div style={bloque}>

                <label style={label}>
                  Categoría
                </label>

                <select

                  style={input}

                  value={
                    formData.categoria
                  }

                  onChange={(e) =>
                    setFormData({

                      ...formData,

                      categoria:
                        e.target.value
                    })
                  }
                >

                  <option value="">
                    Seleccionar
                  </option>

                  {
                    categorias.map((cat) => (

                      <option
                        key={cat}
                        value={cat}
                      >

                        {cat}

                      </option>

                    ))
                  }

                </select>

              </div>

            </div>



            {/* DESCRIPCION */}
            <div style={bloque}>

              <label style={label}>
                Descripción técnica
              </label>

              <textarea

                rows={1}

                style={{
                  ...textarea,
                  minHeight: 55
                }}

                placeholder="
Describir técnicamente la novedad
                "

                value={
                  formData.descripcion
                }

                onChange={(e) =>
                  setFormData({

                    ...formData,

                    descripcion:
                      e.target.value
                  })
                }
              />

            </div>



            {/* ACCION */}
            <div style={bloque}>

              <label style={label}>
                Acción realizada
              </label>

              <textarea

                rows={1}

                style={{
                  ...textarea,
                  minHeight: 55
                }}

                placeholder="
Describir trabajo realizado
                "

                value={
                  formData
                    .accion_realizada
                }

                onChange={(e) =>
                  setFormData({

                    ...formData,

                    accion_realizada:
                      e.target.value
                  })
                }
              />

            </div>



            {/* OBSERVACIONES */}
            <div style={bloque}>

              <label style={label}>
                Observaciones y repuestos
              </label>

              <textarea

                rows={1}

                style={{
                  ...textarea,
                  minHeight: 55
                }}

                placeholder="
Observaciones o repuestos utilizados
                "

                value={
                  formData.observaciones
                }

                onChange={(e) =>
                  setFormData({

                    ...formData,

                    observaciones:
                      e.target.value
                  })
                }
              />

            </div>



            {/* ESTADOS */}
            <div style={bloque}>

              <label style={label}>
                Estado de la novedad
              </label>



              <div style={estadosRow}>

                {/* EJECUTADO */}
                <div

                  style={{
                    ...estadoBox,

                    ...(formData.estado_novedad ===
                    "ejecutado"

                      ? estadoEjecutado

                      : {})
                  }}

                  onClick={() =>
                    setFormData({

                      ...formData,

                      estado_novedad:
                        "ejecutado"
                    })
                  }
                >

                  ⭕ Ejecutado

                </div>



                {/* SEGUIMIENTO */}
                <div

                  style={{
                    ...estadoBox,

                    ...(formData.estado_novedad ===
                    "seguimiento"

                      ? estadoSeguimiento

                      : {})
                  }}

                  onClick={() =>
                    setFormData({

                      ...formData,

                      estado_novedad:
                        "seguimiento"
                    })
                  }
                >

                  ⭕ Seguimiento

                </div>



                {/* PENDIENTE */}
                <div

                  style={{
                    ...estadoBox,

                    ...(formData.estado_novedad ===
                    "pendiente"

                      ? estadoPendiente

                      : {})
                  }}

                  onClick={() =>
                    setFormData({

                      ...formData,

                      estado_novedad:
                        "pendiente"
                    })
                  }
                >

                  ⭕ Pendiente

                </div>

              </div>

            </div>



            {/* BOTONES */}
            <div
              style={{
                marginTop: 22,

                display: "flex",

                gap: 12,

                flexDirection:
                  mobile
                    ? "column"
                    : "row"
              }}
            >

              {/* GUARDAR */}
              <button

                onClick={guardarCambios}

                style={{

                  flex: 1,

                  border: "none",

                  borderRadius:
                    theme.radius.md,

                  padding:
                    mobile
                      ? "14px"
                      : "16px",

                  background:
                    theme.colors.primary,

                  color: "#ffffff",

                  fontWeight: 700,

                  fontSize:
                    mobile
                      ? theme.fonts.bodySM
                      : theme.fonts.bodyMD,

                  cursor: "pointer"
                }}
              >

                {
                  guardando
                    ? "Guardando..."
                    : "💾 Guardar novedad"
                }

              </button>



              {/* CANCELAR */}
              <button

                onClick={
                  cancelarNovedad
                }

                style={{

                  flex: 1,

                  border: "none",

                  borderRadius:
                    theme.radius.md,

                  padding:
                    mobile
                      ? "14px"
                      : "16px",

                  background:
                    "#ef4444",

                  color: "#ffffff",

                  fontWeight: 700,

                  fontSize:
                    mobile
                      ? theme.fonts.bodySM
                      : theme.fonts.bodyMD,

                  cursor: "pointer"
                }}
              >

                ❌ Cancelar novedad

              </button>

            </div>

          </>

        )
      }

    </div>

  );
}

export default CardNovedad;