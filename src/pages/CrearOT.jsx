import { useEffect, useState } from "react";
import { supabase } from "../supabaseClient";

function CrearOT({ usuario }) {

  // ============================================
  // 📱 RESPONSIVE
  // ============================================

  const mobile = window.innerWidth < 768;

  // ============================================
  // 🎯 STATES
  // ============================================

  const [paises, setPaises] = useState([]);

  const [proyectos, setProyectos] = useState([]);

  const [ubicaciones, setUbicaciones] = useState([]);

  const [vehiculos, setVehiculos] = useState([]);

  const [tecnicos, setTecnicos] = useState([]);

  const [pais, setPais] = useState("");

  const [proyecto, setProyecto] = useState("");

  const [ubicacion, setUbicacion] = useState("");

  const [vehiculo, setVehiculo] = useState("");

  const [tecnicoSeleccionado, setTecnicoSeleccionado] =
    useState("");

  const [tecnicosOT, setTecnicosOT] = useState([]);

  // ============================================
  // 🚀 INIT
  // ============================================

  useEffect(() => {

    obtenerPaises();

    obtenerTecnicos();

  }, []);

  // ============================================
  // 🌎 PAISES
  // ============================================

  const obtenerPaises = async () => {

    const { data, error } = await supabase
      .from("pais_id")
      .select("*")
      .order("pais", { ascending: true });

    if (error) {

      console.error(error);

    } else {

      setPaises(data || []);
    }
  };

  // ============================================
  // 📁 PROYECTOS
  // ============================================

  const obtenerProyectos = async (paisId) => {

    const { data, error } = await supabase
      .from("proyectos")
      .select("*")
      .eq("pais_id", paisId)
      .order("nombre", { ascending: true });

    if (error) {

      console.error(error);

    } else {

      setProyectos(data || []);
    }
  };

  // ============================================
  // 📍 UBICACIONES
  // ============================================

  const obtenerUbicaciones = async (proyectoId) => {

    const { data, error } = await supabase
      .from("ubicaciones")
      .select("*")
      .eq("proyecto_id", proyectoId)
      .order("nombre", { ascending: true });

    if (error) {

      console.error(error);

    } else {

      setUbicaciones(data || []);
    }
  };

  // ============================================
  // 🚒 VEHICULOS
  // ============================================

  const obtenerVehiculos = async (
    proyectoId,
    ubicacionId
  ) => {

    const { data, error } = await supabase
      .from("vehiculos")
      .select("*")
      .eq("proyecto_id", proyectoId)
      .eq("ubicacion_id", ubicacionId)
      .order("nombre", { ascending: true });

    if (error) {

      console.error(error);

    } else {

      setVehiculos(data || []);
    }
  };

  // ============================================
  // 👨‍🔧 TECNICOS
  // ============================================

  const obtenerTecnicos = async () => {

    const { data, error } = await supabase
      .from("tecnicos")
      .select("*")
      .order("nombre", { ascending: true });

    if (error) {

      console.error(error);

    } else {

      setTecnicos(data || []);
    }
  };

  // ============================================
  // 🛠️ CREAR OT
  // ============================================

  const crearOT = async () => {

    if (
      !pais ||
      !proyecto ||
      !ubicacion ||
      !vehiculo
    ) {

      alert("Completa toda la información");

      return;
    }

    const { data, error } = await supabase
      .from("ordenes_trabajo")
      .insert([
        {
          pais_id: pais,
          proyecto_id: proyecto,
          ubicacion_id: ubicacion,
          vehiculo_id: vehiculo,
          estado: "pendiente",
        }
      ])
      .select()
      .single();

    if (error) {

      console.error(error);

      alert("Error creando OT");

      return;
    }

    // 👨‍🔧 INSERTAR TECNICOS

    if (tecnicosOT.length > 0) {

      const inserts = tecnicosOT.map((id) => ({
        orden_trabajo_id: data.id,
        tecnico_id: id
      }));

      await supabase
        .from("ot_tecnicos")
        .insert(inserts);
    }

    // 🚀 REDIRECCION

    console.log("OT creada:", data);
    console.log("ID OT:", data?.id);

    window.location.href = `/ot/${data.id}`;
  };

  // ============================================
  // 🎨 ESTILOS
  // ============================================

  const estilos = {

    pagina: {

      minHeight: "100vh",

      background: "#edf2f7",

      padding: mobile ? 14 : 30,

      display: "flex",

      justifyContent: "center"
    },

    container: {

      width: "100%",

      maxWidth: 540
    },

    subtitulo: {

      textAlign: "center",

      color: "#64748b",

      marginBottom: 18,

      fontSize: mobile ? 15 : 16
    },

    card: {

      background: "white",

      padding: mobile ? 18 : 22,

      borderRadius: 22,

      boxShadow: "0 5px 15px rgba(0,0,0,0.05)",

      marginBottom: 18
    },

    tituloCard: {

      textAlign: "center",

      marginBottom: 22,

      color: "#0f172a",

      fontSize: mobile ? 17 : 18,

      fontWeight: 700
    },

    input: {

      width: "100%",

      padding: mobile ? 14 : 15,

      borderRadius: 14,

      border: "1px solid #cbd5e1",

      marginBottom: 14,

      fontSize: mobile ? 14 : 15,

      background: "#fff",

      color: "#0f172a",

      boxSizing: "border-box",

      outline: "none"
    },

    botonPrincipal: {

      width: "100%",

      background: "#2563eb",

      color: "white",

      border: "none",

      borderRadius: 18,

      padding: mobile ? 16 : 18,

      fontSize: mobile ? 16 : 17,

      fontWeight: 700,

      cursor: "pointer",

      marginTop: 5
    }
  };

  // ============================================
  // 🚀 RENDER
  // ============================================

  return (

    <div style={estilos.pagina}>

      <div style={estilos.container}>

        {/* SUBTITULO */}
        <div style={estilos.subtitulo}>
          Selecciona vehículo y equipo técnico
        </div>

        {/* 🚒 UBICACION */}
        <div style={estilos.card}>

          <div style={estilos.tituloCard}>
            🚒 Ubicación del vehículo
          </div>

          {/* 🌎 PAIS */}
          <select
            value={pais}
            onChange={(e) => {

              setPais(e.target.value);

              setProyecto("");

              setUbicacion("");

              setVehiculo("");

              setProyectos([]);

              setUbicaciones([]);

              setVehiculos([]);

              obtenerProyectos(e.target.value);

            }}
            style={estilos.input}
          >

            <option value="">
              🌎 País
            </option>

            {paises.map((p) => (

              <option
                key={p.id}
                value={p.id}
              >
                {p.pais}
              </option>

            ))}

          </select>

          {/* 📁 PROYECTO */}
          <select
            value={proyecto}
            onChange={(e) => {

              setProyecto(e.target.value);

              setUbicacion("");

              setVehiculo("");

              setUbicaciones([]);

              setVehiculos([]);

              obtenerUbicaciones(
                e.target.value
              );

            }}
            style={estilos.input}
          >

            <option value="">
              📁 Proyecto
            </option>

            {proyectos.map((p) => (

              <option
                key={p.id}
                value={p.id}
              >
                {p.nombre}
              </option>

            ))}

          </select>

          {/* 📍 UBICACION */}
          <select
            value={ubicacion}
            onChange={(e) => {

              setUbicacion(e.target.value);

              setVehiculo("");

              setVehiculos([]);

              obtenerVehiculos(
                proyecto,
                e.target.value
              );

            }}
            style={estilos.input}
          >

            <option value="">
              📍 Ubicación
            </option>

            {ubicaciones.map((u) => (

              <option
                key={u.id}
                value={u.id}
              >
                {u.nombre}
              </option>

            ))}

          </select>

          {/* 🚒 VEHICULO */}
          <select
            value={vehiculo}
            onChange={(e) =>
              setVehiculo(e.target.value)
            }
            style={{
              ...estilos.input,
              marginBottom: 0
            }}
          >

            <option value="">
              🚒 Vehículo
            </option>

            {vehiculos.map((v) => (

              <option
                key={v.id}
                value={v.id}
              >
                {v.nombre}
              </option>

            ))}

          </select>

        </div>

        {/* 👨‍🔧 EQUIPO TECNICO */}
        <div style={estilos.card}>

          <div style={estilos.tituloCard}>
            👨‍🔧 Equipo técnico
          </div>

          {/* SELECT + BOTON */}
          <div
            style={{
              display: "flex",
              gap: 10,
              width: "100%",
              alignItems: "center"
            }}
          >

            <select
              value={tecnicoSeleccionado}
              onChange={(e) =>
                setTecnicoSeleccionado(
                  e.target.value
                )
              }
              style={{
                ...estilos.input,
                flex: 1,
                minWidth: 0,
                marginBottom: 0
              }}
            >

              <option value="">
                Seleccionar técnico
              </option>

              {tecnicos.map((t) => (

                <option
                  key={t.id}
                  value={t.id}
                >
                  {t.nombre}
                </option>

              ))}

            </select>

            {/* ➕ */}
            <button
              onClick={() => {

                if (!tecnicoSeleccionado)
                  return;

                if (
                  tecnicosOT.includes(
                    tecnicoSeleccionado
                  )
                )
                  return;

                setTecnicosOT([
                  ...tecnicosOT,
                  tecnicoSeleccionado
                ]);

                setTecnicoSeleccionado("");

              }}
              style={{
                background: "#16a34a",
                color: "white",
                border: "none",
                borderRadius: 12,
                minWidth: 52,
                height: 52,
                cursor: "pointer",
                fontSize: 20,
                fontWeight: 700
              }}
            >
              ➕
            </button>

          </div>

          {/* 👨‍🔧 LISTA TECNICOS */}
          <div
            style={{
              marginTop: 15,
              display: "flex",
              flexDirection: "column",
              gap: 10
            }}
          >

            {tecnicosOT.map((id) => {

              const tecnico = tecnicos.find(
                (t) => t.id === id
              );

              if (!tecnico) return null;

              return (

                <div
                  key={id}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    background: "#f1f5f9",
                    padding: 12,
                    borderRadius: 14
                  }}
                >

                  {/* FOTO + INFO */}
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 12
                    }}
                  >

                    <img
                      src={
                        tecnico.foto_url ||
                        "https://via.placeholder.com/50"
                      }
                      alt={tecnico.nombre}
                      style={{
                        width: 50,
                        height: 50,
                        borderRadius: "50%",
                        objectFit: "cover",
                        border: "2px solid #e2e8f0"
                      }}
                    />

                    <div>

                      <div
                        style={{
                          fontWeight: 700,
                          color: "#0f172a",
                          fontSize: 14
                        }}
                      >
                        {tecnico.nombre}
                      </div>

                      <div
                        style={{
                          fontSize: 12,
                          color: "#64748b"
                        }}
                      >
                        Técnico asignado
                      </div>

                    </div>

                  </div>

                  {/* ❌ ELIMINAR */}
                  <button
                    onClick={() => {

                      setTecnicosOT(
                        tecnicosOT.filter(
                          (t) => t !== id
                        )
                      );

                    }}
                    style={{
                      background: "#ef4444",
                      color: "white",
                      border: "none",
                      width: 34,
                      height: 34,
                      borderRadius: 10,
                      cursor: "pointer",
                      fontWeight: 700
                    }}
                  >
                    ✕
                  </button>

                </div>

              );

            })}

          </div>

        </div>

        {/* 🚀 CREAR */}
        <button
          onClick={crearOT}
          style={estilos.botonPrincipal}
        >
          ✨ Crear Orden de Trabajo
        </button>

      </div>

    </div>
  );
}

export default CrearOT;