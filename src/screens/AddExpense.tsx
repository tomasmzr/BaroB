import { useLocation, useNavigate } from 'react-router-dom'
import ExpenseForm, { type Prefill } from '../components/ExpenseForm'
import { Icon } from '../components/ui'
import { useGroup } from '../state/session'

/** Pantalla de carga rápida: es lo primero que se abre al tocar el ícono. */
export default function AddExpense() {
  const nav = useNavigate()
  const { group } = useGroup()
  // Al "Repetir" un gasto llega precargado (valor, descripción y categoría).
  const prefill = (useLocation().state as { prefill?: Prefill } | null)?.prefill
  const close = () => nav('/', { replace: true })
  return (
    <div className="page">
      <div className="top">
        <button className="icon-btn" onClick={close} aria-label="Cerrar"><Icon name="close" /></button>
        <h1 style={{ fontSize: 18 }}>{prefill ? 'Repetir gasto' : 'Nuevo gasto'}</h1>
        <span style={{ width: 40 }} />
      </div>
      <ExpenseForm key={`${group.id}-${prefill ? JSON.stringify(prefill) : ''}`} mode="add" onDone={close} prefill={prefill} />
    </div>
  )
}
