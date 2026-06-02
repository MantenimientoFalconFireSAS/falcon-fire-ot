import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import { useEffect, useState } from "react";

import { supabase } from "./supabaseClient";



// 📄 PÁGINAS
import Login from "./pages/Login.jsx";
import OT from "./pages/OT.jsx";
import CrearOT from "./pages/CrearOT.jsx";



function App() {

  // ============================================
  // 🎯 STATES
  // ============================================

  const [session, setSession] = useState(null);

  const [usuario, setUsuario] = useState(null);



  // ============================================
  // 🚀 INIT
  // ============================================

  useEffect(() => {

    // SESIÓN ACTUAL
    supabase.auth.getSession().then(({ data }) => {

      setSession(data.session);

      if (data.session) {

        obtenerUsuario(data.session.user);

      }

    });



    // CAMBIOS DE SESIÓN
    const { data: listener } =
      supabase.auth.onAuthStateChange(
        (_event, session) => {

          setSession(session);

          if (session) {

            obtenerUsuario(session.user);

          } else {

            setUsuario(null);
          }
        }
      );



    return () =>
      listener.subscription.unsubscribe();

  }, []);




  // ============================================
  // 👤 OBTENER USUARIO
  // ============================================

  const obtenerUsuario = async (user) => {

    const { data, error } = await supabase
      .from("usuarios")
      .select("*")
      .eq("auth_id", user.id)
      .single();

    if (error) {

      console.error(
        "Error obteniendo usuario:",
        error
      );

    } else {

      setUsuario(data);
    }
  };




  // ============================================
  // ⏳ LOADING
  // ============================================

  if (session && !usuario) {

    return (

      <div
        style={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 22,
          fontWeight: 700
        }}
      >
        Cargando...
      </div>

    );
  }




  // ============================================
  // 🚀 RENDER
  // ============================================

  return (

    <BrowserRouter>

      <Routes>

        {/* ==================================== */}
        {/* 🔒 SIN LOGIN */}
        {/* ==================================== */}

        {!session && (

          <Route
            path="*"
            element={<Login />}
          />

        )}



        {/* ==================================== */}
        {/* 🔓 CON LOGIN */}
        {/* ==================================== */}

        {session && usuario && (

          <>

            {/* HOME */}
            <Route
              path="/"
              element={

                usuario.rol === "coordinador"

                  ? (
                    <Navigate to="/crear-ot" />
                  )

                  : (
                    <Navigate to="/crear-ot" />
                  )
              }
            />



            {/* CREAR OT */}
            <Route
              path="/crear-ot"
              element={
                <CrearOT usuario={usuario} />
              }
            />



            {/* OT */}
            <Route
              path="/ot/:id"
              element={
                <OT usuario={usuario} />
              }
            />



            {/* FALLBACK */}
            <Route
              path="*"
              element={
                <Navigate to="/" />
              }
            />

          </>

        )}

      </Routes>

    </BrowserRouter>
  );
}

export default App;