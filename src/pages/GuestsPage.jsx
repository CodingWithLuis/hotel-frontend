import { Plus, UsersRound } from 'lucide-react'
import PageHeader from '../components/ui/PageHeader'
import PrimaryButton from '../components/ui/PrimaryButton'
import DataTable from '../components/ui/DataTable'
import { guests } from '../data/mockData'

export default function GuestsPage() {
  return <>
    <PageHeader eyebrow="Recepción" title="Huéspedes" description="Consulta huéspedes titulares y acompañantes registrados en el hotel." action={<PrimaryButton><Plus size={18}/>Nuevo huésped</PrimaryButton>} />
    <div className="mb-5 grid gap-4 sm:grid-cols-3">
      {[['Huéspedes activos','31'],['Acompañantes actuales','12'],['Registros del mes','84']].map(([l,v]) => <div key={l} className="rounded-2xl border soft-border bg-white p-5 card-shadow"><p className="text-sm font-semibold text-slate-500">{l}</p><p className="mt-2 text-2xl font-black text-slate-900">{v}</p></div>)}
    </div>
    <DataTable rows={guests} columns={[
      { key:'name', label:'Nombre' }, { key:'document', label:'Documento' }, { key:'phone', label:'Teléfono' }, { key:'country', label:'País' }, { key:'currentStay', label:'Estancia' }, { key:'companions', label:'Acompañantes', render:v => <span className="font-bold text-slate-700">{v}</span> }
    ]}/>
  </>
}
