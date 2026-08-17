export const homeQuantityToggle = (event, id, stock) => {
  const currentCardElement = document.querySelector(`#card${id}`);
  //   console.log(currentCardElement);

  const productQuantity = currentCardElement.querySelector(".productQuantity");
  //   console.log(productQuantity);

  let quantity = parseInt(productQuantity.getAttribute("data-quantity")) || 1;

  if (event.target.classList.contains("cartIncrement")) {
    if (quantity < stock) {
      quantity++;
    } else if (quantity === stock) {
      quantity = stock;
    }
  }

  if (event.target.classList.contains("cartDecrement")) {
    if (quantity > 1) {
      quantity--;
    }
  }

  productQuantity.textContent = quantity;
  console.log(quantity);

  productQuantity.setAttribute("data-quantity", quantity.toString());
  return quantity;
};
