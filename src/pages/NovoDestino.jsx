import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../supabase'
import PaginaLayout from '../components/PaginaLayout'
import './FormularioDestino.css'

function NovoDestino() {
  const [titulo, setTitulo] = useState('')
  const [destino, setDestino] = useState('')
  const [preco, setPreco] = useState('')
  const [duracaoDias, setDuracaoDias] = useState('5')
  const [categoria, setCategoria] = useState('Nacional')
  const navegar = useNavigate()

  function voltar() {
    navegar('/destinos')
  }

  async function cadastrarDestino(e) {
    e.preventDefault()

    if (titulo.trim() === '' || destino.trim() === '' || preco === '') {
      alert('Preencha todos os campos obrigatórios!')
      return
    }

    const { error } = await supabase
      .from('destinos')
      .insert({
        titulo: titulo.trim(),
        destino: destino.trim(),
        preco: Number(preco),
        duracao_dias: Number(duracaoDias) || 1,
        categoria: categoria.trim()
      })

    if (error) {
      alert('Erro ao cadastrar destino: ' + error.message)
    } else {
      alert('Destino cadastrado com sucesso!')
      navegar('/destinos')
    }
  }

  return (
    <PaginaLayout>
      <div className="pagina-formulario-destino">
        <h1>Novo destino</h1>

        <form onSubmit={cadastrarDestino}>
          <div className="campo-formulario">
            <label>Nome do pacote</label>
            <input
              type="text"
              value={titulo}
              onChange={(e) => setTitulo(e.target.value)}
              placeholder="Ex.: Praias de Arraial do Cabo"
            />
          </div>

          <div className="campo-formulario">
            <label>Destino (Cidade / País)</label>
            <input
              type="text"
              value={destino}
              onChange={(e) => setDestino(e.target.value)}
              placeholder="Ex.: Arraial do Cabo - RJ"
            />
          </div>

          <div className="campo-formulario">
            <label>Preço (R$)</label>
            <input
              type="number"
              step="0.01"
              value={preco}
              onChange={(e) => setPreco(e.target.value)}
              placeholder="Ex.: 1890.00"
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
              placeholder="Nacional, Internacional, Ecoturismo..."
            />
          </div>

          <div className="acoes-formulario">
            <button type="submit" className="botao-primario">
              Cadastrar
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

export default NovoDestino
