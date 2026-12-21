import Header from "./features/user/Header";
import ProductList from "./features/products/ProductList";
import Cart from "./features/cart/Cart";

export default function App() {
  return (
    <div>
      <Header />
      <ProductList />
      <Cart />
    </div>
  );
}
