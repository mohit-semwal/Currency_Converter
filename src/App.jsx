import { useState } from 'react'
import InputBox from './components/InputBox'
import useCurrencyInfo from './custom_hooks/useCurrencyInfo'


function App() {

    const [amount, setAmount] = useState(0)
  const [from, setFrom] = useState("usd")
  const [to, setTo] = useState("inr")
  const [convertedAmount, setConvertedAmount] = useState(0)

  const currencyInfo = useCurrencyInfo(from)
  const options = Object.keys(currencyInfo)

  const swap = () => {
    setFrom(to)
    setTo(from)
    setConvertedAmount(amount)
    setAmount(convertedAmount)
  }

  const convert = () => {
    setConvertedAmount(amount * currencyInfo[to])
  }

  return (
    <div className="w-full min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <div className="max-w-lg w-full bg-white shadow-2xl rounded-2xl p-8 border border-gray-200">
        <h1 className="text-2xl font-bold text-center text-blue-700 mb-6">Currency Converter</h1>

        <form
          onSubmit={(e) => {
            e.preventDefault()
            convert()
          }}
          className="space-y-5"
        >
          <InputBox
            label="From"
            amount={amount}
            currencyOptions={options}
            onCurrencyChange={(currency) => setFrom(currency)}
            selectCurrency={from}
            onAmountChange={(amount) => setAmount(amount)}
          />

          <div className="relative w-full flex justify-center">
            <button
              type="button"
              onClick={swap}
              className="px-5 py-2.5 bg-indigo-600 text-white rounded-xl shadow hover:bg-blue-700 transition"
            >
              Swap
            </button>
          </div>

          <InputBox
            label="To"
            amount={convertedAmount}
            currencyOptions={options}
            onCurrencyChange={(currency) => setTo(currency)}
            selectCurrency={to}
            amountDisable
          />

          <button
            type="submit"
            className="w-full py-3 bg-indigo-700 text-white font-semibold rounded-xl shadow hover:bg-blue-800 transition"
          >
            Convert {from.toUpperCase()} → {to.toUpperCase()}
          </button>
        </form>
      </div>
    </div>
  )
}

export default App
