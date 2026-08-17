import { getCartProductFromLS } from "./getCartProducts";

export const updateCartProductTotal = () => {
  let productSubTotal = document.querySelector(".productSubTotal");
  let productFinalTotal = document.querySelector(".productFinalTotal");
  let localcartProducts = getCartProductFromLS();
  let initialValue = 0;
  let totalProductPrice = localcartProducts.reduce((accum, curElem) => {
    let ProductPrice = Number(curElem.price) || 0;

    return accum + ProductPrice;
  }, initialValue);

  console.log(totalProductPrice);

  productSubTotal.textContent = `₹${totalProductPrice.toFixed(2)}`;
  productFinalTotal.textContent = `₹${(totalProductPrice + 50).toFixed(2)}`;
};
