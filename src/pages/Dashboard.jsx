import PaginaLayout from '../components/PaginaLayout'
import CartaoIndicador from '../components/CartaoIndicador'
import './Dashboard.css'

function Dashboard() {
  return (
    <PaginaLayout>
      <h2>Dashboard da Agência</h2>
      <p>Bem-vindo ao painel de pacotes e reservas!</p>

      <div className="indicadores">
        <CartaoIndicador titulo="Pacotes ativos" valor="24" />
        <CartaoIndicador titulo="Reservas no mês" valor="68" />
        <CartaoIndicador titulo="Destinos cadastrados" valor="12" />
      </div>
    </PaginaLayout>
  )
}

export default Dashboard
