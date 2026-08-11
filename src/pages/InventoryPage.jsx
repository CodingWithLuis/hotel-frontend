import { PackagePlus } from 'lucide-react'
import PageHeader from '../components/ui/PageHeader'
import PrimaryButton from '../components/ui/PrimaryButton'
import DataTable from '../components/ui/DataTable'
import StatusBadge from '../components/ui/StatusBadge'
import { inventory } from '../data/mockData'
export default function InventoryPage(){return <><PageHeader eyebrow="Operación" title="Inventario" description="Existencias de insumos del hotel y alertas de stock mínimo." action={<PrimaryButton><PackagePlus size={18}/>Registrar movimiento</PrimaryButton>}/><DataTable rows={inventory} columns={[{key:'name',label:'Producto'},{key:'category',label:'Categoría'},{key:'stock',label:'Stock actual'},{key:'min',label:'Stock mínimo'},{key:'status',label:'Estado',render:v=><StatusBadge>{v}</StatusBadge>}]}/></>}
