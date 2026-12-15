import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../supabase'
import PaginaLayout from '../components/PaginaLayout'
import './Destinos.css'

function Destinos() {
  const [destinos, setDestinos] = useState([])
  const [carregando, setCarregando] = useState(true)
  const navegar = useNavigate()

  async function buscarDestinos() {
    setCarregando(true)
    const { data, error } = await supabase
      .from('destinos')
      .select('*')
      .order('id', { ascending: true })

    if (error) {
      alert('Erro ao consultar destinos: ' + error.message)
    } else {
      setDestinos(data)
    }
    setCarregando(false)
  }

  useEffect(() => {
    buscarDestinos()
  }, [])

  function novoDestinoPage() {
    navegar('/novo-destino')
  }

  function editarDestinoPage(id) {
    navegar(`/editar-destino/${id}`)
  }

  async function excluirDestino(id) {
    const { error } = await supabase
      .from('destinos')
      .delete()
      .eq('id', id)

    if (error) {
      alert('Erro ao excluir destino: ' + error.message)
      return
    }

    alert('Destino excluído com sucesso!')
    buscarDestinos()
  }

  return (
    <PaginaLayout>
      <div className="pagina-destinos">
        <div className="cabecalho-destinos">
          <h1>Destinos cadastrados</h1>
          <button className="botao-novo-destino" onClick={novoDestinoPage}>
            Novo destino
          </button>
        </div>

        <table className="tabela-destinos">
          <thead>
            <tr>
              <th>Pacote</th>
              <th>Destino</th>
              <th>Categoria</th>
              <th>Duração</th>
              <th>Preço (R$)</th>
              <th>Ações</th>
            </tr>
          </thead>
          <tbody>
            {carregando ? (
              <tr>
                <td colSpan="6">Carregando destinos...</td>
              </tr>
            ) : destinos.length === 0 ? (
              <tr>
                <td colSpan="6">Nenhum destino cadastrado.</td>
              </tr>
            ) : (
              destinos.map((item) => (
                <tr key={item.id}>
                  <td>{item.titulo}</td>
                  <td>{item.destino}</td>
                  <td>{item.categoria}</td>
                  <td>{item.duracao_dias} dias</td>
                  <td>R$ {Number(item.preco).toFixed(2)}</td>
                  <td>
                    <button
                      className="botao-acao"
                      onClick={() => editarDestinoPage(item.id)}
                    >
                      Editar
                    </button>
                    <button
                      className="botao-acao botao-excluir"
                      onClick={() => excluirDestino(item.id)}
                    >
                      Excluir
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </PaginaLayout>
  )
}

export default Destinos
