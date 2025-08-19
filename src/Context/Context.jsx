import { createContext, useState } from "react";

export const Context = createContext()

const ContextProvider = ({children}) => {

    const [cart, setCart] = useState([])

const buyProducts = (product) => {
  const productrepeat = cart.find((item) => item.id === product.id)

  if (productrepeat) {
    // Si el producto ya está en el carrito, solo le sumo 1 a quantity
    setCart(
      cart.map((item) => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item)
    )
  } else {
    // Si no está en el carrito, lo agrego como viene (ya tiene quantity: 1 en db.json)
    setCart([...cart, product])
  }
}

    return (
        <Context.Provider value={{ cart, setCart, buyProducts}}>
            {children}
        </Context.Provider>
    )
}



export default ContextProvider

