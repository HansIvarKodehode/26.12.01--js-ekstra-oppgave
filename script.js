const receipt = document.getElementById("receipt");
const howMany = document.getElementById("howMany");
const whichType = document.getElementById("whichType");
const order = document.getElementById("orderButton");
let customerNumber = 1;

order.addEventListener("click", () => ordered());
let error = false;

// pizza subfunctions
function orderPizza(type, amount) {
  console.log("Buenos noches"); // welcome

  let totalPrice = getPrice(type) * amount;
  console.log(totalPrice);
  printReceipt(type, totalPrice, amount);
}

function getPrice(type) {
  if (type === "margherita") {
    return 150;
  } else if (type === "hawaiian") {
    return 200;
  } else if (type === "kebab") {
    return 215;
  } else if (type === "meat lovers") {
    return 250;
  } else {
    console.log("we don't have that");
    error = true;
    return 0;
  }
}
function printReceipt(type, price, amount) {
  if (amount < 1 || price < 0) {
    error = true;
  }

  let str = `Customer ${customerNumber} have ordered ${amount} ${type}, with a total price of: ${price} \r\n`;

  if (error) {
    error = false;
    str = `Smething has gone terribly wrong with customer #${customerNumber}'s order \r\n`;
    str += `-Potential reasons for error:  \r\n`;
    str += `--The total price is:          ${price}  \r\n`;
    str += `--The total amount ordered is: ${amount} \r\n`;
    str += `--The type ordered is:         ${type} \r\n`;
  }

  customerNumber++;
  receipt.innerText += str;
}

function ordered() {
  let type = whichType.value;
  let amount = howMany.value;
  orderPizza(type, amount);
}
