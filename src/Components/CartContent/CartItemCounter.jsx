import { useContext } from "react";
import { Context } from "../../Context/Context";
const CartItemCounter = ({product}) => {
    const {cart, setCart, buyProducts} = useContext(Context);

    const decreaseQuantity = () => {
        const productrepeat = cart.find((item) => item.id === product.id)

        productrepeat.quantity !==1  &&  /* esto hace que si quantity es 1, no se disminuya */
     setCart( cart.map((item) => item.id === product.id ? { ...item, quantity: productrepeat.quantity - 1 } : item)) 
            
        
    }

  return (
    <>
       <p className="counter-button" onClick={decreaseQuantity}>
         -
       </p>
       <p>
         {product.quantity}
       </p>
       <p className="counter-button" onClick={() => buyProducts(product)}>
         +
       </p>
    </>
  )
}

export default CartItemCounter