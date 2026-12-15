import { useNavigate } from 'react-router-dom'
import { supabase } from '../supabase'
import './MenuLateral.css'

function MenuLateral() {
  const navegar = useNavigate()

  function irParaDashboard() {
    navegar('/dashboard')
  }

  function irParaDestinos() {
    navegar('/destinos')
  }

  function irParaNovoDestino() {
    navegar('/novo-destino')
  }

  async function sair() {
    const { error } = await supabase.auth.signOut()
    if (error) {
      alert('Erro ao sair do sistema!')
      return
    }
    navegar('/')
  }

  return (
    <aside className="menu-lateral">
      <h2>Menu</h2>
      <ul>
        <li>
          <a
            href="#dashboard"
            onClick={(e) => {
              e.preventDefault()
              irParaDashboard()
            }}
          >
            Dashboard
          </a>
        </li>
        <li>
          <a
            href="#destinos"
            onClick={(e) => {
              e.preventDefault()
              irParaDestinos()
            }}
          >
            Destinos
          </a>
        </li>
        <li>
          <a
            href="#novo-destino"
            onClick={(e) => {
              e.preventDefault()
              irParaNovoDestino()
            }}
          >
            Novo Destino
          </a>
        </li>
      </ul>

      <button className="botao-sair" onClick={sair}>
        Sair
      </button>
    </aside>
  )
}

export default MenuLateral
