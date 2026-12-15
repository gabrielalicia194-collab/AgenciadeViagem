import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { supabase } from '../supabase'
import PaginaLayout from '../components/PaginaLayout'
import './FormularioDestino.css'

function EditarDestino() {
  const { id } = useParams()
  const navegar = useNavigate()

  const [titulo, setTitulo] = useState('')
  const [destino, setDestino] = useState('')
  const [preco, setPreco] = useState('')
  const [duracaoDias, setDuracaoDias] = useState('5')
  const [categoria, setCategoria] = useState('Nacional')

  useEffect(() => {
    async function buscarDestino() {
      const { data, error } = await supabase
        .from('destinos')
        .select('*')
        .eq('id', id)
        .single()

      if (error) {
        alert('Erro ao consultar destino: ' + error.message)
      } else if (data) {
        setTitulo(data.titulo)
        setDestino(data.destino)
        setPreco(String(data.preco))
        setDuracaoDias(String(data.duracao_dias))
        setCategoria(data.categoria)
      }
    }

    buscarDestino()
  }, [id])

  function voltar() {
    navegar('/destinos')
  }

  async function atualizarDestino(e) {
    e.preventDefault()

    if (titulo.trim() === '' || destino.trim() === '' || preco === '') {
      alert('Preencha todos os campos obrigatórios!')
      return
    }

    const { error } = await supabase
      .from('destinos')
      .update({
        titulo: titulo.trim(),
        destino: destino.trim(),
        preco: Number(preco),
        duracao_dias: Number(duracaoDias) || 1,
        categoria: categoria.trim()
      })
      .eq('id', id)

    if (error) {
      alert('Erro ao atualizar destino: ' + error.message)
    } else {
      alert('Destino atualizado com sucesso!')
      navegar('/destinos')
    }
  }

  return (
    <PaginaLayout>
      <div className="pagina-formulario-destino">
        <h1>Editar destino</h1>

        <form onSubmit={atualizarDestino}>
          <div className="campo-formulario">
            <label>Nome do pacote</label>
            <input
              type="text"
              value={titulo}
              onChange={(e) => setTitulo(e.target.value)}
            />
          </div>

          <div className="campo-formulario">
            <label>Destino (Cidade / País)</label>
            <input
              type="text"
              value={destino}
              onChange={(e) => setDestino(e.target.value)}
            />
          </div>

          <div className="campo-formulario">
            <label>Preço (R$)</label>
            <input
              type="number"
              step="0.01"
              value={preco}
              onChange={(e) => setPreco(e.target.value)}
            />
          </div>

          <div className="campo-formulario">
            <label>Duração (em dias)</label>
            <input
              type="number"
              min="1"
              value={duracaoDias}
              onChange={(e) => setDuracaoDias(e.target.value)}
            />
          </div>

          <div className="campo-formulario">
            <label>Categoria</label>
            <input
              type="text"
              value={categoria}
              onChange={(e) => setCategoria(e.target.value)}
            />
          </div>

          <div className="acoes-formulario">
            <button type="submit" className="botao-primario">
              Salvar alterações
            </button>
            <button type="button" className="botao-secundario" onClick={voltar}>
              Voltar
            </button>
          </div>
        </form>
      </div>
    </PaginaLayout>
  )
}

export default EditarDestino
