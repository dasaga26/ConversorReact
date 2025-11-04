import React, { useState } from 'react'
import './App.css'

function App() {
  const [euros, setEuros] = useState(0)
  const [dollars, setDollars] = useState(0)
  const [yuan, setYuan] = useState(0)
  const [amount, setAmount] = useState(0)
  const [currency, setCurrency] = useState('euro')
  
  function convert() {
    if (currency === 'euro') {
      setDollars(amount * 1.2)
      setYuan(amount * 7.8)
      setEuros(amount)
    } else if (currency === 'dollar') {
      setDollars(amount)
      setYuan(amount * 6.5)
      setEuros(amount * 0.83)
    } else if (currency === 'yuan') {
      setDollars(amount * 0.15)
      setYuan(amount)
      setEuros(amount * 0.13)
    }
  }

  return (
    <div className="App">
      <h1>Welcome to the Conversion App</h1>
      
      <p>Euros: {euros}</p>
      <p>Dollars: {dollars}</p>
      <p>Yuan: {yuan}</p>

      <select name="currencys" id="currencys" onChange={(e) => setCurrency(e.target.value)}>
        <option value="euro">Euro</option>
        <option value="dollar">Dollar</option>
        <option value="yuan">Yuan</option>
      </select>
      <input type="number" name="amount" id="amount" onChange={(e) => setAmount(e.target.value)}/>
      <button onClick={() => convert()}>Convertir</button>
    </div>
  )
}

export default App