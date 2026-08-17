import { getCartProductFromLS } from "./getCartProducts";
import { showToast } from "./showToast";
import { updateCartValue } from "./updateCartValue";

// to get  the cart data  from local storage
// to update the cart value also to get  the the data always ready from LS
getCartProductFromLS();

export const addToCart = (event, id, stock) => {
  let arrLocalStorageProduct = getCartProductFromLS();

  const currentProdElem = document.querySelector(`#card${id}`);
  //   console.log(currentProdElem);

  let quantity = currentProdElem.querySelector(".productQuantity").innerText;
  let price = currentProdElem.querySelector(".productPrice").innerText;
  // console.log(quantity, price);
  price = price.replace("₹", "");

  // to checking the existing product from local storage before adding in add to cart button

  let existingProd = arrLocalStorageProduct.find(
    (curProd) => curProd.id === id,
  );

  // for only updates price and quantity wehther matches prod id in LS
  if (existingProd && quantity > 1) {
    quantity = Number(existingProd.quantity) + Number(quantity);
    price = Number(price * quantity);
    let updatedCart = { id, quantity, price };

    // remaining data update n ho in LS me to ,map ka use krke new updted data de isi liye kiye h jis id match ho jaye update kr dega|
    updatedCart = arrLocalStorageProduct.map((curProd) => {
      return curProd.id === id ? updatedCart : curProd;
    });

    // fir LS ko updatedcart se  udate kr de rhe h LS me updated data dikhaye
    localStorage.setItem("cartProductLS", JSON.stringify(updatedCart));
    // console.log(updatedCart);

    // show toast when product added to the cart
    // console.log("Add Toast Called", id);
    showToast("add", id);
  }

  // for checking duplicate data in LS
  if (existingProd) {
    // alert("its duplicate data");
    showToast("add", id);
    return false;
  }

  price = Number(price * quantity);

  quantity = Number(quantity);
  // let updateCart = {id, quantity, price};
  arrLocalStorageProduct.push({ id, quantity, price });
  localStorage.setItem("cartProductLS", JSON.stringify(arrLocalStorageProduct));

  // update the cart button value

  updateCartValue(arrLocalStorageProduct);

  // show toast when product added to the cart
  showToast("add", id);
};
