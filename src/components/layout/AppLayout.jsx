import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import Sidebar from './Sidebar'
import Topbar from './Topbar'

export default function AppLayout() {
  const [open, setOpen] = useState(false)
  const [collapsed, setCollapsed] = useState(false)
  return (
    <div className="min-h-screen bg-[#f7faf9]">
      <Sidebar open={open} setOpen={setOpen} collapsed={collapsed} setCollapsed={setCollapsed} />
      <div className={`min-h-screen transition-all duration-300 ${collapsed ? 'lg:ml-[92px]' : 'lg:ml-[280px]'}`}>
        <Topbar collapsed={collapsed} setCollapsed={setCollapsed} />
        <main className="p-5 md:p-8 xl:p-10"><Outlet /></main>
      </div>
    </div>
  )
}
