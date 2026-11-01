import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { expect, test } from 'vitest'
import App from './App.jsx'

test('rute tidak dikenal menampilkan 404', () => {
  render(
    <MemoryRouter initialEntries={['/tidak-ada']}>
      <App />
    </MemoryRouter>,
  )
  expect(screen.getByRole('heading', { name: '404' })).toBeInTheDocument()
})

test('halaman beranda menampilkan judul utama tema', () => {
  render(
    <MemoryRouter initialEntries={['/']}>
      <App />
    </MemoryRouter>,
  )
  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/Resep Masakan Nusantara/i)
})

test('halaman tentang menampilkan nama dan NIM mahasiswa', () => {
  render(
    <MemoryRouter initialEntries={['/tentang']}>
      <App />
    </MemoryRouter>,
  )
  expect(screen.getByText(/124140031/)).toBeInTheDocument()
  expect(screen.getByText(/Febrian Yoel Anggara Saputra/i)).toBeInTheDocument()
})

test('halaman statistik menampilkan tabel resep per kategori', async () => {
  render(
    <MemoryRouter initialEntries={['/statistik']}>
      <App />
    </MemoryRouter>,
  )
  expect(await screen.findByRole('table')).toBeInTheDocument()
})
