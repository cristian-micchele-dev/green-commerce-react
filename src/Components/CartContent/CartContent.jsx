import Navbar from "../Navbar/Navbar"
import CartElements from "./CartElements"
import CartTotal from "./CartTotal"
import "./CartContent.css"
import { useContext } from "react"
import { Context } from "../../Context/Context"


const CartContent = () => {
  const { cart } = useContext(Context);

  return (
    <> 
      <Navbar />
      {cart.length > 0 ? (
        <>
          <CartElements /> 
          <CartTotal /> 
        </>
      ) : (
        <h2 className="cart-empty">El carrito está vacío</h2>
      )}
    </>
  );
};

export default CartContent