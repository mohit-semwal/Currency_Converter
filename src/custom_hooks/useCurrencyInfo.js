import { useEffect, useState } from "react";
/*
A custom hook is a JavaScript function in React 
whose name starts with use and allows you to reuse stateful
 logic across multiple components, without repeating code.
 */
function useCurrencyInfo(currency) {
    const [data, setData] = useState({})
    useEffect(() => {
        fetch(`https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/${currency}.json`)
            .then((response) => response.json())
            .then((response) => setData(response[currency]))
    }, [currency])
    return data
}

export default useCurrencyInfo;