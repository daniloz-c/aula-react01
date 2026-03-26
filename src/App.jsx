import { useState } from 'react'
import './App.css'
import logo from './assets/logo.png'
import banner from './assets/banner.png'
import FormularioDeEvento from './components/FormularioDeEvento'

function App() {
  return (
    <main>
      <header>
        <img src={logo} />
      </header>

      <section>
        <img src={banner} />
      </section>

      <FormularioDeEvento />
    </main>
  )
}

export default App
