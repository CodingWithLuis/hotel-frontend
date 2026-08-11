import { Building2, Plus } from 'lucide-react'
import PageHeader from '../components/ui/PageHeader'
import PrimaryButton from '../components/ui/PrimaryButton'
import DataTable from '../components/ui/DataTable'
import StatusBadge from '../components/ui/StatusBadge'
import { locals } from '../data/mockData'
export default function LocalsPage(){return <><PageHeader eyebrow="Arrendamientos" title="Locales" description="Control de locales comerciales, inquilinos, contratos y canon mensual." action={<PrimaryButton><Plus size={18}/>Nuevo contrato</PrimaryButton>}/><div className="mb-5 rounded-2xl bg-gradient-to-r from-garden-800 to-garden-600 p-6 text-white card-shadow"><div className="flex items-center gap-4"><div className="grid h-12 w-12 place-items-center rounded-xl bg-white/15"><Building2/></div><div><p className="text-sm text-garden-100">Ingresos mensuales estimados por locales activos</p><p className="text-3xl font-black">$1,830.00</p></div></div></div><DataTable rows={locals} columns={[{key:'number',label:'Local'},{key:'tenant',label:'Inquilino'},{key:'monthlyPrice',label:'Mensualidad',render:v=>`$${v.toFixed(2)}`},{key:'start',label:'Inicio'},{key:'end',label:'Fin'},{key:'status',label:'Estado',render:v=><StatusBadge>{v}</StatusBadge>}]}/></>}
