import { useEffect, useState } from "react";

import { supabase } from "../../supabaseClient";

import { theme } from "../layout/theme";

function FotosNovedad({ novedadId }) {

  const [fotos, setFotos] = useState([]);

  const [subiendo, setSubiendo] = useState(false);


  // ==========================================
  // 🚀 CARGAR FOTOS
  // ==========================================

  useEffect(() => {

    obtenerFotos();

  }, []);


  const obtenerFotos = async () => {

    const { data, error } = await supabase

      .from("fotos_novedades")

      .select("*")

      .eq("novedad_id", novedadId)

      .order("created_at", { ascending: false });

    if (!error) {

      setFotos(data || []);

    }

  };


  // ==========================================
  // 📸 SUBIR FOTO
  // ==========================================

  const subirFoto = async (e) => {

    try {

      const file = e.target.files[0];

      if (!file) return;

      setSubiendo(true);


      // ======================================
      // NOMBRE ÚNICO
      // ======================================

      const nombreArchivo = `
${Date.now()}-${file.name}
      `;


      // ======================================
      // STORAGE
      // ======================================

      const { error: storageError } = await supabase

        .storage

        .from("novedades")

        .upload(nombreArchivo, file);

      if (storageError) {

        console.log(storageError);

        alert("Error subiendo foto");

        setSubiendo(false);

        return;

      }


      // ======================================
      // URL PÚBLICA
      // ======================================

      const { data: publicUrlData } = supabase

        .storage

        .from("novedades")

        .getPublicUrl(nombreArchivo);

      const fotoUrl =
        publicUrlData.publicUrl;


      // ======================================
      // GUARDAR EN BD
      // ======================================

      const { error } = await supabase

        .from("fotos_novedades")

        .insert([

          {

            novedad_id: novedadId,

            foto_url: fotoUrl,

            tipo_foto: "general",

            comentario: ""

          }

        ]);

      if (error) {

        console.log(error);

        alert("Error guardando foto");

        setSubiendo(false);

        return;

      }


      // ======================================
      // REFRESH
      // ======================================

      await obtenerFotos();

      setSubiendo(false);

    } catch (err) {

      console.log(err);

      alert("Error inesperado");

      setSubiendo(false);

    }

  };


  // ==========================================
  // 🚀 UI
  // ==========================================

  return (

    <div style={container}>


      {/* ======================================
          BOTÓN
      ====================================== */}

      <label style={btnFoto}>

        ➕ Agregar foto

        <input

          type="file"

          accept="image/*"

          capture="environment"

          onChange={subirFoto}

          style={{ display: "none" }}

        />

      </label>


      {/* ======================================
          LOADING
      ====================================== */}

      {subiendo && (

        <p style={loading}>

          Subiendo evidencia...

        </p>

      )}


      {/* ======================================
          GRID
      ====================================== */}

      <div style={gridFotos}>


        {fotos.map((foto) => (

          <div

            key={foto.id}

            style={cardFoto}

          >

            <img

              src={foto.foto_url}

              alt="evidencia"

              style={imgFoto}

            />


            <div style={footerFoto}>


              <span>

                📸 Evidencia

              </span>

            </div>

          </div>

        ))}

      </div>


      {/* ======================================
          EMPTY
      ====================================== */}

      {fotos.length === 0 && !subiendo && (

        <p style={empty}>

          No hay evidencias registradas

        </p>

      )}

    </div>

  );

}


// ==============================================
// 🎨 ESTILOS
// ==============================================

const container = {

  marginTop: 14

};


const btnFoto = {

  background: "#2563eb",

  color: "#ffffff",

  padding: "12px 18px",

  borderRadius: 14,

  cursor: "pointer",

  display: "inline-block",

  fontWeight: 700,

  fontSize: 14

};


const loading = {

  marginTop: 14,

  color: "#64748b",

  fontWeight: 600

};


const gridFotos = {

  display: "grid",

  gridTemplateColumns:
    "repeat(auto-fit, minmax(220px, 1fr))",

  gap: 14,

  marginTop: 20

};


const cardFoto = {

  background: "#ffffff",

  borderRadius: 18,

  overflow: "hidden",

  boxShadow: "0 2px 10px rgba(0,0,0,0.06)"

};


const imgFoto = {

  width: "100%",

  height: 220,

  objectFit: "cover"

};


const footerFoto = {

  padding: 12,

  fontSize: 13,

  fontWeight: 600,

  color: "#334155"

};


const empty = {

  marginTop: 20,

  color: "#64748b"

};


export default FotosNovedad;