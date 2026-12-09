import { useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import useKoleksi from '../hooks/useKoleksi.js'
import './Tambah.css'

const AWAL = {
  judul: '',
  kategori: 'Makanan Utama',
  daerahAsal: '',
  waktuMasak: 30,
  tingkatKesulitan: 'mudah',
}

const API = 'http://localhost:8001'

export default function Tambah() {
  const { tambah } = useKoleksi()
  const navigate = useNavigate()
  const [form, setForm] = useState(AWAL)
  const [galat, setGalat] = useState('')
  const [bahan, setBahan] = useState('')
  const [saran, setSaran] = useState(null)
  const [memuatSaran, setMemuatSaran] = useState(false)
  const [galatSaran, setGalatSaran] = useState('')
  const kontrolRef = useRef(null)

  const ubah = (e) => {
    const { name, value } = e.target
    setForm({ ...form, [name]: value })
  }

  const mintaSaran = async () => {
    setGalatSaran('')
    setSaran(null)
    setMemuatSaran(true)
    const kontrol = new AbortController()
    kontrolRef.current = kontrol
    try {
      const r = await fetch(API + '/saran-kategori', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ judul: form.judul.trim(), bahan: bahan.trim() }),
        signal: kontrol.signal,
      })
      if (r.status === 502) throw new Error('Model AI gagal memberi saran (502). Coba lagi sebentar lagi.')
      if (!r.ok) throw new Error('Server membalas ' + r.status + '.')
      const data = await r.json()
      setSaran(data)
      setForm((f) => ({ ...f, kategori: data.kategori }))
    } catch (e) {
      if (e.name === 'AbortError') setGalatSaran('Permintaan saran dibatalkan.')
      else if (e.message.startsWith('Model') || e.message.startsWith('Server')) setGalatSaran(e.message)
      else setGalatSaran('Tidak dapat menghubungi server API. Pastikan API berjalan, lalu coba lagi.')
    } finally {
      setMemuatSaran(false)
    }
  }

  const batalSaran = () => {
    if (kontrolRef.current) kontrolRef.current.abort()
  }

  const simpan = (e) => {
    e.preventDefault()
    if (!form.judul.trim()) {
      setGalat('Judul wajib diisi.')
      return
    }
    tambah({
      ...form,
      judul: form.judul.trim(),
      waktuMasak: Number(form.waktuMasak) || 0,
    })
    navigate('/koleksi')
  }

  return (
    <form className="formulir" onSubmit={simpan} noValidate>
      <h1>Tambah Resep</h1>

      <label htmlFor="judul">Judul</label>
      <input id="judul" name="judul" value={form.judul} onChange={ubah} />
      {galat && <p role="alert">{galat}</p>}

      <label htmlFor="kategori">Kategori</label>
      <select id="kategori" name="kategori" value={form.kategori} onChange={ubah}>
        <option value="Makanan Utama">Makanan Utama</option>
        <option value="Kudapan">Kudapan</option>
        <option value="Minuman">Minuman</option>
        <option value="Sambal">Sambal</option>
      </select>

      <label htmlFor="bahan">Bahan utama (untuk saran kategori AI)</label>
      <textarea
        id="bahan"
        value={bahan}
        onChange={(e) => setBahan(e.target.value)}
        rows={3}
        placeholder="Contoh: cabai rawit, terasi bakar, tomat, gula merah"
      />
      <div>
        <button
          type="button"
          onClick={mintaSaran}
          disabled={memuatSaran || form.judul.trim().length < 3 || bahan.trim().length < 10}
        >
          Sarankan Kategori (AI)
        </button>
        {memuatSaran && (
          <button type="button" onClick={batalSaran}>
            Batalkan
          </button>
        )}
      </div>
      {memuatSaran && <p>Meminta saran AI... biasanya sekitar 5 sampai 15 detik.</p>}
      {galatSaran && <p role="alert">{galatSaran}</p>}
      {saran && (
        <p>
          <strong>Dibuat AI</strong> - Saran kategori: <strong>{saran.kategori}</strong> (keyakinan{' '}
          {Math.round(saran.keyakinan * 100)}%). {saran.alasan} Pilihan kategori di atas sudah diisi
          dari saran ini; periksa dan ubah bila tidak sesuai.
        </p>
      )}

      <label htmlFor="daerahAsal">Daerah Asal</label>
      <input id="daerahAsal" name="daerahAsal" value={form.daerahAsal} onChange={ubah} />

      <label htmlFor="waktuMasak">Waktu Masak (menit)</label>
      <input
        id="waktuMasak"
        name="waktuMasak"
        type="number"
        min="1"
        value={form.waktuMasak}
        onChange={ubah}
      />

      <label htmlFor="tingkatKesulitan">Tingkat Kesulitan</label>
      <select id="tingkatKesulitan" name="tingkatKesulitan" value={form.tingkatKesulitan} onChange={ubah}>
        <option value="mudah">Mudah</option>
        <option value="sedang">Sedang</option>
        <option value="sulit">Sulit</option>
      </select>

      <button type="submit">Simpan</button>
    </form>
  )
}
