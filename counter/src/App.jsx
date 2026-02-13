import { useState } from 'react'
import './App.css'
import Counter from './Counter';

function App() {
  return (
    <>
      <div className='container'>
          <h1>Increase and decrese count value</h1>
          <Counter />
      </div>
    </>
  )
}

export default App
