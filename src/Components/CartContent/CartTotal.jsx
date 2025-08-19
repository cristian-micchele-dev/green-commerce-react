import { useContext } from "react";
import { Context } from "../../Context/Context";

const CartTotal = () => {
    const {cart} = useContext(Context);
    const total = cart.reduce((acc, product) => acc +  product.price * product.quantity, 0);

  return (
    <div className="cartTotal">
        <h3>Total: ${total}</h3>
    </div>
  )
}

export default CartTotal