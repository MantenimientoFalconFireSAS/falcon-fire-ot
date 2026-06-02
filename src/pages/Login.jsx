import { useState } from "react";

import { supabase } from "../supabaseClient";

import { theme } from "../components/layout/theme";



function Login() {

  // ============================================
  // 🎯 STATES
  // ============================================

  const [correo, setCorreo] = useState("");

  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);



  // ============================================
  // 🔐 LOGIN
  // ============================================

  const iniciarSesion = async () => {

    if (!correo || !password) {

      alert("Completa todos los campos");

      return;
    }

    setLoading(true);

    const { error } = await supabase.auth.signInWithPassword({
      email: correo,
      password
    });

    setLoading(false);

    if (error) {

      alert(error.message);
    }
  };



  // ============================================
  // 📱 RESPONSIVE
  // ============================================

  const mobile = window.innerWidth < 768;



  // ============================================
  // 🎨 STYLES
  // ============================================

  const container = {

    minHeight: "100vh",

    background: theme.background,

    display: "flex",

    alignItems: "center",

    justifyContent: "center",

    padding: 20,

    fontFamily: theme.font
  };



  const card = {

    width: "100%",

    maxWidth: 380,

    background: "#fff",

    borderRadius: 28,

    padding: mobile ? 28 : 38,

    boxShadow: "0 8px 30px rgba(0,0,0,0.06)",

    textAlign: "center"
  };



  const titulo = {

    margin: 0,

    fontSize: mobile ? 30 : 38,

    fontWeight: 900,

    color: "#0F172A",

    letterSpacing: -1
  };



  const subtitulo = {

    marginTop: 10,

    marginBottom: 34,

    color: theme.textSecondary,

    fontSize: mobile ? 14 : 15,

    lineHeight: 1.5
  };



  const input = {

    width: "100%",

    padding: mobile ? 14 : 16,

    marginBottom: 16,

    borderRadius: 16,

    border: `1px solid ${theme.border}`,

    background: theme.background,

    color: theme.text,

    fontSize: mobile ? 15 : 16,

    outline: "none",

    boxSizing: "border-box"
  };



  const boton = {

    width: "100%",

    padding: mobile ? 14 : 16,

    borderRadius: 16,

    border: "none",

    background: "#1565D8",

    color: "#fff",

    fontWeight: 700,

    fontSize: mobile ? 15 : 16,

    cursor: "pointer",

    marginTop: 6,

    transition: "0.2s",

    boxShadow: "0 4px 12px rgba(21,101,216,0.25)"
  };



  // ============================================
  // 🚀 RENDER
  // ============================================

  return (

    <div style={container}>

      <div style={card}>

        {/* LOGO / TITULO */}
        <h1 style={titulo}>
          Falcon Fire 🔥
        </h1>

        <div style={subtitulo}>
          Sistema inteligente de gestión
          <br />
          para mantenimiento ARFF
        </div>



        {/* INPUT CORREO */}
        <input
          type="email"
          placeholder="Correo"
          value={correo}
          onChange={(e) => setCorreo(e.target.value)}
          style={input}
        />



        {/* INPUT PASSWORD */}
        <input
          type="password"
          placeholder="Contraseña"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={input}
        />



        {/* BOTÓN */}
        <button
          onClick={iniciarSesion}
          style={boton}
        >

          {
            loading
              ? "Ingresando..."
              : "Iniciar sesión"
          }

        </button>

      </div>

    </div>
  );
}

export default Login;