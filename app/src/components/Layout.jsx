import { Outlet } from 'react-router-dom'
import Navigasi from './Navigasi.jsx'
import Footer from './Footer.jsx'
import './Layout.css'

export default function Layout() {
  return (
    <div className="kerangka">
      <header id="app-header" className="kepala">
        <strong>Resep Masakan Nusantara</strong>
        <Navigasi />
      </header>
      <main id="konten-utama" className="isi">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}