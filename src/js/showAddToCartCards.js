import { getCartProductFromLS } from "../../public/getCartProducts";
import products from "../../API/products.json";
import { fetchQauntityFromCartLS } from "../../public/fetchQauntityFromCartLS";
import { removeProdFromCart } from "../../public/removeProdFromCart";
import { incermentDecrement } from "../../public/incrementDecrement";
import { updateCartProductTotal } from "../../public/updateCartProductTotal";

let cartProducts = getCartProductFromLS();

let filterProducts = products.filter((curProd) => {
  return cartProducts.some((curElem) => curElem.id === curProd.id);
});

console.log(filterProducts);

// to update the add to cart page

const cartElement = document.querySelector("#productCartContainer");
const templateContainer = document.querySelector("#productTemplate");

const showCartProduct = () => {
  filterProducts.forEach((curProd) => {
    const { category, id, image, name, stock, price } = curProd;

    let productClone = document.importNode(templateContainer.content, true);

    // to upadate the cart price dynamycally in cart button from local storage

    let LSActualData = fetchQauntityFromCartLS(id, price);

    productClone.querySelector("#cardValue").setAttribute("id", `card${id}`);
    productClone.querySelector(".category").innerText = category;
    productClone.querySelector(".productName").innerText = name;
    productClone.querySelector(".productImage").src = image;

    productClone.querySelector(".productQuantity").innerText =
      LSActualData.quantity;

    productClone.querySelector(".productPrice").innerText =
      LSActualData.price.toFixed(2);
    // console.log(productClone);

    // Handle increment and decrement button
    productClone
      .querySelector(".stockElement")
      .addEventListener("click", (event) => {
        incermentDecrement(event, id, stock, price);
      });

    // Handle the removecartprod through remove button
    productClone
      .querySelector(".remove-to-cart-button")
      .addEventListener("click", () => removeProdFromCart(id));

    cartElement.appendChild(productClone);
  });
};

// showing the cartProduct using the function

showCartProduct();

// Calculating the card total in our cartProducts page
updateCartProductTotal();
