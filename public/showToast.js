// export function showToast(operation, id) {
//   const toast = document.createElement("div");
//   toast.classList.add("toast");

//   // set the content of the toast  based on the operation

//   if (operation === "add") {
//     toast.textContent = `Product with ID ${id} has been added`;
//   } else {
//     toast.textContent = `Product with ID ${id} has been delete`;
//   }

//   document.body.appendChild(toast);

//   // Automatically remove the toast after a few seconds

//   setTimeout(() => {
//     toast.remove();
//   }, 2000);
// }

export function showToast(operation, id) {
  const toast = document.createElement("div");
  toast.classList.add("toast");

  if (operation === "add") {
    toast.innerHTML = `✅ Product (ID: ${id}) added to cart`;
  } else if (operation === "delete") {
    toast.innerHTML = `🗑️ Product (ID: ${id}) removed from cart`;
  }

  document.body.appendChild(toast);

  // Show animation
  setTimeout(() => {
    toast.classList.add("show");
  }, 10);

  // Hide animation
  setTimeout(() => {
    toast.classList.remove("show");

    setTimeout(() => {
      toast.remove();
    }, 300);
  }, 2000);
}
