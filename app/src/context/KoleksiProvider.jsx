import { useEffect, useState } from 'react'
import { KoleksiContext } from './koleksiContext.js'

const API = 'http://localhost:8001'

export function KoleksiProvider({ children }) {
  const [items, setItems] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    async function muat() {
      try {
        const res = await fetch(`${API}/item`)
        if (!res.ok) throw new Error(`Gagal memuat data (status ${res.status})`)
        setItems(await res.json())
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }
    muat()
  }, [])

  const tambah = async (item) => {
    const res = await fetch(`${API}/item`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(item),
    })
    if (!res.ok) throw new Error(`Gagal menyimpan (status ${res.status})`)
    const baru = await res.json()
    setItems((lama) => [...(lama ?? []), baru])
    return baru
  }

  const hapus = async (id) => {
    const res = await fetch(`${API}/item/${id}`, { method: 'DELETE' })
    if (!res.ok && res.status !== 404) {
      throw new Error(`Gagal menghapus (status ${res.status})`)
    }
    setItems((lama) => (lama ?? []).filter((item) => String(item.id) !== String(id)))
  }

  return (
    <KoleksiContext.Provider value={{ items: items ?? [], loading, error, tambah, hapus }}>
      {children}
    </KoleksiContext.Provider>
  )
}
