import { getCartProductFromLS } from "./getCartProducts";
import { updateCartProductTotal } from "./updateCartProductTotal";

export const incermentDecrement = (event, id, stock, price) => {
  const currentCardElement = document.querySelector(`#card${id}`);

  const productQuantity = currentCardElement.querySelector(".productQuantity");
  const productPrice = currentCardElement.querySelector(".productPrice");

  let localStoragePrice = 0;
  let quantity = 1;

  // To Get te Data from LocalSrtorage;

  let localCartProducts = getCartProductFromLS();
  let existingProd = localCartProducts.find((curProd) => curProd.id === id);

  if (existingProd) {
    quantity = existingProd.quantity;
    localStoragePrice = existingProd.price;
  } else {
    localStoragePrice = price;
    price = price;
  }

  if (event.target.classList.contains("cartIncrement")) {
    if (quantity < stock) {
      quantity++;
    } else if (quantity === stock) {
      quantity = stock;
      localStoragePrice = price * stock;
    }
  }

  if (event.target.classList.contains("cartDecrement")) {
    if (quantity > 1) {
      quantity--;
    }
  }

  // finally we will update the price in LocalStorage
  localStoragePrice = price * quantity;
  localStoragePrice = Number(localStoragePrice.toFixed(2));
  let updatedCart = { id, quantity, price: localStoragePrice };

  // remaining data update n ho in LS me to ,map ka use krke new updted data de isi liye kiye h jis id match ho jaye update kr dega|
  updatedCart = localCartProducts.map((curProd) => {
    return curProd.id === id ? updatedCart : curProd;
  });

  // fir LS ko updatedcart se  udate kr de rhe h LS me updated data dikhaye
  localStorage.setItem("cartProductLS", JSON.stringify(updatedCart));

  updateCartProductTotal();

  // alsi we need to reflect the change on the screen too
  productQuantity.innerText = quantity;
  productPrice.innerText = localStoragePrice;
};
