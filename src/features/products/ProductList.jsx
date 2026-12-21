import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addItem } from "../cart/cartSlice";
// import { fakeProducts } from "../../data/fakeProducts";
import {
  fetchProducts,
  selectProductsStatus,
  selectAllProducts,
  selectProductsError,
} from "./productsSlice";

function ProductList() {
  const dispatch = useDispatch();
  const productsStatus = useSelector(selectProductsStatus);
  const products = useSelector(selectAllProducts);
  const errorMessage = useSelector(selectProductsError);

  useEffect(() => {
    if (productsStatus === "idle") dispatch(fetchProducts());
  }, [dispatch, productsStatus]);

  return (
    <div>
      <h2>Products</h2>

      {productsStatus === "loading" && <p>Loading products</p>}

      {productsStatus === "failed" && <p>{errorMessage}</p>}

      <ul>
        {products.map((item) => (
          <li key={item.id}>
            {item.title} - ${item.price}
            <button onClick={() => dispatch(addItem(item))}>Add to cart</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ProductList;
