import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { beforeEach, expect, test, vi } from 'vitest'
import App from './App.jsx'

const DATA = [
  {
    id: '1',
    judul: 'Rendang Daging Sapi Minangkabau',
    kategori: 'Makanan Utama',
    daerahAsal: 'Padang, Sumatera Barat',
    waktuMasak: 240,
    tingkatKesulitan: 'sulit',
  },
]

beforeEach(() => {
  localStorage.clear()
  vi.stubGlobal('fetch', vi.fn(async () => new Response(JSON.stringify(DATA))))
})

function buka(path) {
  render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>,
  )
}

test('menampilkan data hasil fetch di halaman koleksi', async () => {
  buka('/koleksi')
  expect(await screen.findByText('Rendang Daging Sapi Minangkabau')).toBeInTheDocument()
})

test('form menolak judul kosong', async () => {
  buka('/tambah')
  await userEvent.click(screen.getByRole('button', { name: 'Simpan' }))
  expect(screen.getByRole('alert')).toHaveTextContent('Judul wajib diisi')
})

test('form berhasil menambahkan item resep baru', async () => {
  buka('/tambah')
  const inputJudul = screen.getByLabelText(/judul/i)
  await userEvent.type(inputJudul, 'Soto Ayam Lamongan Gurih')
  await userEvent.click(screen.getByRole('button', { name: 'Simpan' }))
  expect(await screen.findByText('Soto Ayam Lamongan Gurih')).toBeInTheDocument()
})