import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { setName } from "./userSlice";
import { selectTotalItems } from "../cart/cartSlice";

function Header() {
  const [draft, setDraft] = useState("");
  const totalItems = useSelector(selectTotalItems);
  const dispatch = useDispatch();

  function handleSubmit(e) {
    if (draft.trim().length === 0) return;
    e.preventDefault();
    dispatch(setName(draft));

    setDraft("");
  }

  return (
    <header>
      <input
        type="text"
        placeholder="Your name"
        value={draft}
        onChange={(e) => setDraft(e.target.value)}
      />
      <button type="submit" onClick={handleSubmit}>
        Save name
      </button>
      <span>Cart Items: {totalItems}</span>
    </header>
  );
}

export default Header;
