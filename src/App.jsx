import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import PageA from './screens/PageA'
import PageC from './screens/PageC'
import PageB from './screens/Pageb'

export default function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<PageA />} />
          <Route path="/saranchai/pageB" element={<PageB />} />
          <Route path="/pageC" element={<PageC />} />
        </Routes>
      </BrowserRouter>
    </>
  )
}
