// =======================================================
// 📁 src/components/novedades/FormularioNovedad.jsx
// =======================================================


// =======================================================
// 📌 IMPORTS
// =======================================================

import { useState } from "react";
import { supabase } from "../../supabaseClient";
import { theme } from "../layout/theme";

// =======================================================
// 🚀 COMPONENTE
// =======================================================

function FormularioNovedad({

  novedad,
  obtenerNovedades

}) {

  // =======================================================
  // 📌 ESTADOS
  // =======================================================

  const [formData, setFormData] = useState({

    sistema: novedad.sistema || "",

    categoria: novedad.categoria || "",

    estado_operacional:
      novedad.estado_operacional || "",

    descripcion:
      novedad.descripcion || "",

    accion_realizada:
      novedad.accion_realizada || "",

    observaciones:
      novedad.observaciones || "",

    estado_novedad:
      novedad.estado_novedad || "pendiente",

    requiere_repuesto:
      novedad.requiere_repuesto || false,

    repuesto_descripcion:
      novedad.repuesto_descripcion || ""

  });



  // =======================================================
  // 📌 HANDLE CHANGE
  // =======================================================

  const handleChange = (e) => {

    const { name, value, type, checked } = e.target;

    setFormData({

      ...formData,

      [name]:
        type === "checkbox"
          ? checked
          : value

    });
  };



  // =======================================================
  // 📌 GUARDAR NOVEDAD
  // =======================================================

  const guardarNovedad = async () => {

    const { error } = await supabase

      .from("novedades_ot")

      .update({

        sistema: formData.sistema,

        categoria: formData.categoria,

        estado_operacional:
          formData.estado_operacional,

        descripcion:
          formData.descripcion,

        accion_realizada:
          formData.accion_realizada,

        observaciones:
          formData.observaciones,

        estado_novedad:
          formData.estado_novedad,

        requiere_repuesto:
          formData.requiere_repuesto,

        repuesto_descripcion:
          formData.repuesto_descripcion

      })

      .eq("id", novedad.id);

    if (error) {

      console.log("❌ Error guardando:", error);

      alert("Error guardando novedad");

      return;
    }

    alert("✅ Novedad actualizada");

    obtenerNovedades();
  };



  // =======================================================
  // 🚀 RENDER
  // =======================================================

  return (

    <div style={styles.container}>


      {/* ==============================================
          📌 GRID 2 COLUMNAS
      ============================================== */}

      <div style={styles.grid}>


        {/* ==========================================
            🔹 SISTEMA
        ========================================== */}

        <div style={styles.box}>

          <label style={styles.label}>
            Sistema
          </label>

          <select
            name="sistema"
            value={formData.sistema}
            onChange={handleChange}
            style={styles.select}
          >

            <option value="">
              Seleccionar
            </option>

            <option>
              Tren Motriz y Chasis
            </option>

            <option>
              Sistema de Extinción
            </option>

            <option>
              Sistema Eléctrico
            </option>

            <option>
              Sistema Neumático
            </option>

            <option>
              Control y Cabina
            </option>

          </select>

        </div>



        {/* ==========================================
            🔹 CATEGORÍA
        ========================================== */}

        <div style={styles.box}>

          <label style={styles.label}>
            Categoría
          </label>

          <select
            name="categoria"
            value={formData.categoria}
            onChange={handleChange}
            style={styles.select}
          >

            <option value="">
              Seleccionar
            </option>

            <option>Fuga</option>
            <option>Ruido</option>
            <option>Temperatura</option>
            <option>Vibración</option>
            <option>Desgaste</option>
            <option>Daño físico</option>
            <option>Falla electrónica</option>
            <option>Corrosión</option>
            <option>Presión</option>
            <option>Operación incorrecta</option>
            <option>Otra</option>

          </select>

        </div>



        {/* ==========================================
            🔹 ESTADO OPERACIONAL
        ========================================== */}

        <div style={styles.box}>

          <label style={styles.label}>
            Estado operacional
          </label>

          <select
            name="estado_operacional"
            value={formData.estado_operacional}
            onChange={handleChange}
            style={styles.select}
          >

            <option value="">
              Seleccionar
            </option>

            <option>
              Operativo
            </option>

            <option>
              Operativo restringido
            </option>

            <option>
              Fuera de servicio
            </option>

          </select>

        </div>



        {/* ==========================================
            🔹 REPUESTO
        ========================================== */}

        <div style={styles.box}>

          <label style={styles.label}>
            Repuesto requerido
          </label>

          <input
            type="text"
            name="repuesto_descripcion"
            value={formData.repuesto_descripcion}
            onChange={handleChange}
            placeholder="Ej: Manguera hidráulica"
            style={styles.input}
          />

        </div>



        {/* ==========================================
            🔹 DESCRIPCIÓN
        ========================================== */}

        <div style={styles.boxGrande}>

          <label style={styles.label}>
            Descripción
          </label>

          <textarea
            name="descripcion"
            value={formData.descripcion}
            onChange={handleChange}
            style={styles.textarea}
          />

        </div>



        {/* ==========================================
            🔹 ACCIÓN REALIZADA
        ========================================== */}

        <div style={styles.boxGrande}>

          <label style={styles.label}>
            Acción realizada
          </label>

          <textarea
            name="accion_realizada"
            value={formData.accion_realizada}
            onChange={handleChange}
            style={styles.textarea}
          />

        </div>



        {/* ==========================================
            🔹 OBSERVACIONES
        ========================================== */}

        <div style={styles.boxGrande}>

          <label style={styles.label}>
            Observaciones
          </label>

          <textarea
            name="observaciones"
            value={formData.observaciones}
            onChange={handleChange}
            style={styles.textarea}
          />

        </div>



        {/* ==========================================
            🔹 ESTADO NOVEDAD
        ========================================== */}

        <div style={styles.boxGrande}>

          <label style={styles.label}>
            Estado novedad
          </label>

          <div style={styles.rowEstados}>


            {/* 🔴 PENDIENTE */}
            <div
              style={{
                ...styles.estadoCard,
                background:
                  formData.estado_novedad === "pendiente"
                    ? "#fee2e2"
                    : "#f8fafc"
              }}
            >

              <input
                type="radio"
                name="estado_novedad"
                value="pendiente"
                checked={
                  formData.estado_novedad === "pendiente"
                }
                onChange={handleChange}
              />

              <span>Pendiente</span>

            </div>



            {/* 🟡 SEGUIMIENTO */}
            <div
              style={{
                ...styles.estadoCard,
                background:
                  formData.estado_novedad === "seguimiento"
                    ? "#fef3c7"
                    : "#f8fafc"
              }}
            >

              <input
                type="radio"
                name="estado_novedad"
                value="seguimiento"
                checked={
                  formData.estado_novedad === "seguimiento"
                }
                onChange={handleChange}
              />

              <span>Seguimiento</span>

            </div>



            {/* 🟢 EJECUTADO */}
            <div
              style={{
                ...styles.estadoCard,
                background:
                  formData.estado_novedad === "ejecutado"
                    ? "#dcfce7"
                    : "#f8fafc"
              }}
            >

              <input
                type="radio"
                name="estado_novedad"
                value="ejecutado"
                checked={
                  formData.estado_novedad === "ejecutado"
                }
                onChange={handleChange}
              />

              <span>Ejecutado</span>

            </div>


          </div>

        </div>


      </div>



      {/* ==============================================
          💾 BOTÓN GUARDAR
      ============================================== */}

      <button
        onClick={guardarNovedad}
        style={styles.btnGuardar}
      >

        Guardar novedad

      </button>


    </div>
  );
}



// =======================================================
// 🎨 ESTILOS
// =======================================================

const styles = {

  // CONTENEDOR
  container: {
    display: "flex",
    flexDirection: "column",
    gap: 20
  },



  // GRID
  grid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: 15
  },



  // BOX NORMAL
  box: {
    background: "#f8fafc",
    borderRadius: 14,
    padding: 15,
    display: "flex",
    flexDirection: "column",
    gap: 8
  },



  // BOX GRANDE
  boxGrande: {
    background: "#f8fafc",
    borderRadius: 14,
    padding: 15,
    display: "flex",
    flexDirection: "column",
    gap: 8,
    gridColumn: "span 2"
  },



  // LABEL
  label: {
    fontSize: 13,
    color: "#64748b",
    fontWeight: "bold"
  },



  // INPUT
  input: {
    padding: 10,
    borderRadius: 10,
    border: "1px solid #cbd5e1",
    fontSize: 14
  },



  // SELECT
  select: {
    padding: 10,
    borderRadius: 10,
    border: "1px solid #cbd5e1",
    fontSize: 14
  },



  // TEXTAREA
  textarea: {
    minHeight: 90,
    padding: 10,
    borderRadius: 10,
    border: "1px solid #cbd5e1",
    resize: "vertical",
    fontSize: 14
  },



  // ROW ESTADOS
  rowEstados: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr 1fr",
    gap: 10
  },



  // CARD ESTADO
  estadoCard: {
    borderRadius: 12,
    padding: 12,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    cursor: "pointer",
    border: "1px solid #e2e8f0"
  },



  // BOTÓN GUARDAR
  btnGuardar: {
    background: "#2563eb",
    color: "#ffffff",
    border: "none",
    borderRadius: 12,
    padding: 14,
    cursor: "pointer",
    fontWeight: "bold",
    fontSize: 15
  }

};


// =======================================================
// 📤 EXPORT
// =======================================================

export default FormularioNovedad;