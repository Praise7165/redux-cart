import { useSelector, useDispatch } from "react-redux";
import {
  removeItem,
  increaseQty,
  decreaseQty,
  selectTotalPrice,
} from "./cartSlice";

function Cart() {
  const userName = useSelector((state) => state.user.name);
  const cartItems = useSelector((state) => state.cart);
  const totalPrice = useSelector(selectTotalPrice);
  const dispatch = useDispatch();

  return (
    <div>
      <h2>{userName ? `${userName}'s Cart` : "Your Cart"}</h2>

      {cartItems.length === 0 && <p>Cart is empty.</p>}

      <ul>
        {cartItems.map((item) => (
          <li key={item.id}>
            {item.title} (${item.price}) x{item.qty}
            <button onClick={() => dispatch(decreaseQty(item.id))}>-</button>
            <button onClick={() => dispatch(increaseQty(item.id))}>+</button>
            <button onClick={() => dispatch(removeItem(item.id))}>
              Remove
            </button>
          </li>
        ))}
      </ul>
      <p>Total: ${totalPrice.toFixed(2)}</p>
    </div>
  );
}

export default Cart;
