import { Plus } from 'lucide-react'
import PageHeader from '../components/ui/PageHeader'
import PrimaryButton from '../components/ui/PrimaryButton'
import DataTable from '../components/ui/DataTable'
import StatusBadge from '../components/ui/StatusBadge'
import { rooms } from '../data/mockData'
export default function RoomsPage(){return <><PageHeader eyebrow="Alojamiento" title="Habitaciones" description="Estado operativo, capacidad y tarifa base por habitación." action={<PrimaryButton><Plus size={18}/>Nueva habitación</PrimaryButton>}/><DataTable rows={rooms} columns={[{key:'number',label:'Habitación'},{key:'category',label:'Categoría'},{key:'floor',label:'Piso'},{key:'capacity',label:'Capacidad'},{key:'price',label:'Tarifa',render:v=>`$${v.toFixed(2)}`},{key:'status',label:'Estado',render:v=><StatusBadge>{v}</StatusBadge>}]}/></>}
