import { Link } from 'react-router-dom'
import useKoleksi from '../hooks/useKoleksi.js'
import mahasiswa from '../../mahasiswa.json'

export default function Beranda() {
  const { items, loading } = useKoleksi()
  const jumlahKategori = new Set(items.map((item) => item.kategori)).size

  return (
    <section className="kartu-beranda">
      <h1>Resep Masakan Nusantara</h1>
      <p className="subjudul">Tema: {mahasiswa.tema}</p>
      {loading ? (
        <p>Memuat ringkasan...</p>
      ) : (
        <>
          <div className="kartu-stat-grid">
            <div className="kartu-stat">
              <span className="stat-label">Total Resep</span>
              <strong className="stat-angka">{items.length}</strong>
            </div>
            <div className="kartu-stat">
              <span className="stat-label">Total Kategori</span>
              <strong className="stat-angka">{jumlahKategori}</strong>
            </div>
          </div>
          <p>
            Ada {items.length} resep dalam {jumlahKategori} kategori.
          </p>
        </>
      )}
      <div style={{ marginTop: '1.25rem' }}>
        <Link to="/koleksi" className="tombol-resep">
          Lihat semua resep
        </Link>
      </div>
    </section>
  )
}