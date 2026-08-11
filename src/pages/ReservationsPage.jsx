import { CalendarPlus } from 'lucide-react'
import PageHeader from '../components/ui/PageHeader'
import PrimaryButton from '../components/ui/PrimaryButton'
import DataTable from '../components/ui/DataTable'
import StatusBadge from '../components/ui/StatusBadge'
import { reservations } from '../data/mockData'
export default function ReservationsPage() { return <><PageHeader eyebrow="Recepción" title="Reservas" description="Control de fechas previstas, habitaciones, titular y cantidad de huéspedes." action={<PrimaryButton><CalendarPlus size={18} />Nueva reserva</PrimaryButton>} /><DataTable rows={reservations} columns={[{ key: 'code', label: 'Código' }, { key: 'guest', label: 'Titular' }, { key: 'room', label: 'Habitación' }, { key: 'arrival', label: 'Entrada' }, { key: 'departure', label: 'Salida' }, { key: 'people', label: 'Personas' }, { key: 'status', label: 'Estado', render: v => <StatusBadge>{v}</StatusBadge> }]} /></> }
