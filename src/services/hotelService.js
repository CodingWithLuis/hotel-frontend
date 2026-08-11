import {
  cashMovements,
  dashboardMetrics,
  expenses,
  guests,
  inventory,
  locals,
  reservations,
  rooms,
} from '../data/mockData'

const wait = (data, delay = 120) => new Promise((resolve) => setTimeout(() => resolve(data), delay))

export const hotelService = {
  getDashboard: () => wait(dashboardMetrics),
  getGuests: () => wait(guests),
  getReservations: () => wait(reservations),
  getRooms: () => wait(rooms),
  getLocals: () => wait(locals),
  getInventory: () => wait(inventory),
  getExpenses: () => wait(expenses),
  getCashMovements: () => wait(cashMovements),
}
