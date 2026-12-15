import { useState, useEffect } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { supabase } from './supabase'
import RotaProtegida from './components/RotaProtegida'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import Destinos from './pages/Destinos'
import NovoDestino from './pages/NovoDestino'
import EditarDestino from './pages/EditarDestino'

function App() {
  const [sessao, setSessao] = useState(null)
  const [carregando, setCarregando] = useState(true)

  useEffect(() => {
    async function verificarSessao() {
      const { data } = await supabase.auth.getSession()
      setSessao(data.session)
      setCarregando(false)
    }

    verificarSessao()

    const { data: authListener } = supabase.auth.onAuthStateChange(
      (_evento, sessaoAtual) => {
        setSessao(sessaoAtual)
      }
    )

    return () => {
      authListener.subscription.unsubscribe()
    }
  }, [])

  if (carregando) {
    return <p>Carregando...</p>
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />

        <Route
          path="/dashboard"
          element={
            <RotaProtegida sessao={sessao}>
              <Dashboard />
            </RotaProtegida>
          }
        />

        <Route
          path="/destinos"
          element={
            <RotaProtegida sessao={sessao}>
              <Destinos />
            </RotaProtegida>
          }
        />

        <Route
          path="/novo-destino"
          element={
            <RotaProtegida sessao={sessao}>
              <NovoDestino />
            </RotaProtegida>
          }
        />

        <Route
          path="/editar-destino/:id"
          element={
            <RotaProtegida sessao={sessao}>
              <EditarDestino />
            </RotaProtegida>
          }
        />
      </Routes>
    </BrowserRouter>
  )
}

export default App
