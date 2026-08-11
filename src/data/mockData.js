export const dashboardMetrics = {
  occupancy: 72,
  occupiedRooms: 18,
  totalRooms: 25,
  currentGuests: 31,
  checkInsToday: 7,
  checkOutsToday: 5,
  pettyCashBalance: 428.5,
  monthlyExpenses: 2840.75,
  activeLocals: 6,
  inventoryAlerts: 4,
}

export const reservations = [
  { id: 1, code: 'RJ-260810-001', guest: 'María López', room: '204', arrival: '10/08/2026 14:00', departure: '13/08/2026 11:00', people: 2, status: 'Confirmada' },
  { id: 2, code: 'RJ-260810-002', guest: 'Carlos Méndez', room: '108', arrival: '10/08/2026 16:00', departure: '11/08/2026 10:00', people: 1, status: 'Check-in' },
  { id: 3, code: 'RJ-260811-003', guest: 'Ana Martínez', room: '305', arrival: '11/08/2026 13:00', departure: '15/08/2026 11:00', people: 3, status: 'Pendiente' },
  { id: 4, code: 'RJ-260811-004', guest: 'Jorge Ramírez', room: '112', arrival: '11/08/2026 15:00', departure: '12/08/2026 10:00', people: 2, status: 'Confirmada' },
]

export const guests = [
  { id: 1, name: 'María López', document: 'DUI 01234567-8', phone: '7012-3456', country: 'El Salvador', currentStay: 'Hab. 204', companions: 1 },
  { id: 2, name: 'Carlos Méndez', document: 'DUI 02345678-9', phone: '7345-1200', country: 'El Salvador', currentStay: 'Hab. 108', companions: 0 },
  { id: 3, name: 'Sofía Herrera', document: 'Pasaporte P82341', phone: '+502 5512-4400', country: 'Guatemala', currentStay: 'Hab. 301', companions: 2 },
  { id: 4, name: 'Diego Torres', document: 'Pasaporte PA99821', phone: '+504 9810-3110', country: 'Honduras', currentStay: 'Sin estancia', companions: 0 },
]

export const rooms = [
  { id: 1, number: '101', category: 'Estándar', floor: '1', capacity: 2, status: 'Disponible', price: 55 },
  { id: 2, number: '108', category: 'Estándar', floor: '1', capacity: 2, status: 'Ocupada', price: 55 },
  { id: 3, number: '204', category: 'Ejecutiva', floor: '2', capacity: 3, status: 'Ocupada', price: 82 },
  { id: 4, number: '305', category: 'Familiar', floor: '3', capacity: 5, status: 'Reservada', price: 110 },
  { id: 5, number: '307', category: 'Ejecutiva', floor: '3', capacity: 3, status: 'Mantenimiento', price: 82 },
]

export const locals = [
  { id: 1, number: 'L-01', tenant: 'Café Jardín', monthlyPrice: 620, start: '01/01/2026', end: '31/12/2026', status: 'Activo' },
  { id: 2, number: 'L-02', tenant: 'Boutique Magnolia', monthlyPrice: 520, start: '15/02/2026', end: '14/02/2027', status: 'Activo' },
  { id: 3, number: 'L-03', tenant: 'Disponible', monthlyPrice: 580, start: '-', end: '-', status: 'Disponible' },
  { id: 4, number: 'L-04', tenant: 'Agencia Viaja+', monthlyPrice: 690, start: '01/06/2026', end: '31/05/2027', status: 'Activo' },
]

export const inventory = [
  { id: 1, name: 'Juego de sábanas matrimonial', category: 'Habitaciones', stock: 24, min: 12, status: 'Correcto' },
  { id: 2, name: 'Toalla blanca grande', category: 'Habitaciones', stock: 9, min: 20, status: 'Bajo' },
  { id: 3, name: 'Shampoo 30 ml', category: 'Amenidades', stock: 86, min: 40, status: 'Correcto' },
  { id: 4, name: 'Limpiador multiusos 1L', category: 'Limpieza', stock: 4, min: 8, status: 'Bajo' },
  { id: 5, name: 'Papel higiénico industrial', category: 'Limpieza', stock: 18, min: 10, status: 'Correcto' },
]

export const expenses = [
  { id: 1, date: '10/08/2026', concept: 'Compra de productos de limpieza', category: 'Limpieza', provider: 'Distribuidora Central', amount: 186.45, status: 'Registrado' },
  { id: 2, date: '09/08/2026', concept: 'Mantenimiento aire acondicionado', category: 'Mantenimiento', provider: 'Clima Service', amount: 320, status: 'Registrado' },
  { id: 3, date: '08/08/2026', concept: 'Reposición de amenidades', category: 'Habitaciones', provider: 'Hotel Supply', amount: 148.9, status: 'Registrado' },
]

export const cashMovements = [
  { id: 1, time: '08:15', concept: 'Apertura de caja', type: 'Ingreso', amount: 150, reference: 'Fondo inicial' },
  { id: 2, time: '09:42', concept: 'Pago recibido', type: 'Ingreso', amount: 85, reference: 'PAY-98431' },
  { id: 3, time: '11:10', concept: 'Compra urgente de insumos', type: 'Egreso', amount: 24.5, reference: 'Vale-0031' },
  { id: 4, time: '14:35', concept: 'Pago recibido', type: 'Ingreso', amount: 218, reference: 'PAY-98467' },
]
