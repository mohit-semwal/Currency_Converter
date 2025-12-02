
import { useId } from "react";
/*
The useId hook in React generates a unique, stable ID that
 can be used for accessibility attributes or anywhere a unique
  identifier is needed in a component. It ensures the ID is
   consistent across server and client renders (important for SSR).
*/ 

function InputBox({
    label,
  amount,
  onAmountChange,
  onCurrencyChange,
  currencyOptions = [],
  selectCurrency = "usd",
  amountDisable = false,
  currencyDisable = false,
  className = "",
}) {
  const amountInputId = useId()

  return (
    <div className={`bg-white border border-gray-300 p-5 rounded-xl shadow flex items-center gap-4 ${className}`}>
      <div className="w-1/2">
        <label htmlFor={amountInputId} className="text-gray-600 mb-1 block text-sm font-medium">
          {label}
        </label>
        <input
          id={amountInputId}
          type="number"
          placeholder="Amount"
          disabled={amountDisable}
          value={amount}
          onChange={(e) => onAmountChange && onAmountChange(Number(e.target.value))}
          className="w-full rounded-lg border border-gray-300 bg-gray-50 px-3 py-2 outline-none focus:ring-2 focus:ring-blue-400 transition"
        />
      </div>

      <div className="w-1/2 text-right">
        <p className="text-gray-600 mb-1 text-sm font-medium">Currency</p>
        <select
          value={selectCurrency}
          onChange={(e) => onCurrencyChange && onCurrencyChange(e.target.value)}
          disabled={currencyDisable}
          className="rounded-lg border border-gray-300 bg-gray-100 px-3 py-2 cursor-pointer outline-none focus:ring-2 focus:ring-blue-400 transition"
        >
          {currencyOptions.map((currency) => (
            <option key={currency} value={currency}>
              {currency.toUpperCase()}
            </option>
          ))}
        </select>
      </div>
    </div>
  )
}

export default InputBox;