import { useContext } from "react";
import { Context } from "../../Context/Context";
import CartItemCounter from "./CartItemCounter";

const CartElements = () => {
  const { cart, setCart } = useContext(Context);

  const deleteProducts = (id) => {
    const foundId = cart.find((product) => product.id === id);
    const newCart = cart.filter((product) => {
      return product !== foundId;
    });
    setCart(newCart);
  }

  return cart.map((product) => {
    return <div className="cart-item-container" key={product.id}>
                <img src={product.img} alt={product.name} />
                <h3>{product.name}</h3>
                <CartItemCounter product={product}/>
                <p>{product.price * product.quantity}</p>
                <button className="cart-delete-product" onClick={() => deleteProducts(product.id)}>
                    ❌
                </button>
            </div>;
  });
};

export default CartElements;
