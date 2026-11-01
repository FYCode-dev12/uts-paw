import { Link, useNavigate, useParams } from 'react-router-dom'
import useKoleksi from '../hooks/useKoleksi.js'

export default function Detail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { items, loading, hapus } = useKoleksi()
  const item = items.find((i) => String(i.id) === id)

  if (loading) return <p>Memuat data...</p>

  if (!item) {
    return (
      <section>
        <h1>Item tidak ditemukan</h1>
        <p>Resep yang Anda cari tidak ditemukan dalam koleksi.</p>
        <Link to="/koleksi">Kembali ke koleksi</Link>
      </section>
    )
  }

  const konfirmasiHapus = () => {
    if (window.confirm(`Hapus resep "${item.judul}"?`)) {
      hapus(item.id)
      navigate('/koleksi')
    }
  }

  return (
    <section>
      <h1>{item.judul}</h1>
      <dl>
        <dt>Kategori</dt>
        <dd>{item.kategori}</dd>
        <dt>Daerah Asal</dt>
        <dd>{item.daerahAsal}</dd>
        <dt>Waktu Masak (menit)</dt>
        <dd>{item.waktuMasak} menit</dd>
        <dt>Tingkat Kesulitan</dt>
        <dd>{item.tingkatKesulitan}</dd>
      </dl>
      <div className="aksi">
        <button type="button" onClick={konfirmasiHapus}>
          Hapus
        </button>
        <Link to="/koleksi" className='tombol-kembali'>Kembali</Link>
      </div>
    </section>
  )
}