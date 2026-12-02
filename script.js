const receipt = document.getElementById("receipt");
const howMany = document.getElementById("howMany");
const whichType = document.getElementById("whichType");
const order = document.getElementById("orderButton");
const available = document.getElementById("available");
let customerNumber = 1;

window.addEventListener("load", () => whatDoWeHave());
order.addEventListener("click", () => ordered());
let error = false;

let pizzas = [
  {
    name: "margherita",
    price: 150,
  },
  {
    name: "hawaiian",
    price: 200,
  },
  {
    name: "kebab",
    price: 215,
  },
  {
    name: "meat lover",
    price: 250,
  },
];

function whatDoWeHave() {
  let menuList = [];
  for (p of pizzas) {
    let menu = `${p.name}: ${p.price},-`;
    menuList.push(menu);
  }
  menuList = menuList.join(" | ");
  available.innerText = menuList;
}

// pizza subfunctions
function orderPizza(type, amount) {
  console.log("Buenos noches"); // welcome
  if (amount != Math.floor(amount)) {
    error = true;
    console.log("wrong amount");
  }

  let totalPrice = getPrice(type) * amount;
  console.log(totalPrice);
  printReceipt(type, totalPrice, amount);
}

function getPrice(type) {
  for (p of pizzas) {
    if (p.name == type) {
      return p.price;
    }
  }
  console.log("type not recognized");
  error = true;
  return 0;
}
function printReceipt(type, price, amount) {
  if (amount < 1 || price < 0) {
    console.log("negative price, or no pizzas ordered");
    error = true;
  }
  let isThereAnS = "";
  if (amount > 1) {
    isThereAnS = "s";
  }

  let str = `Customer ${customerNumber} have ordered ${amount} ${type}${isThereAnS}, with a total price of: ${price},- \r\n`;

  if (error) {
    error = false;
    str = `Smething has gone terribly wrong with customer #${customerNumber}'s order \r\n \r\n`;
    str += `-Potential reasons for error:  \r\n`;
    str += `--The total price is:          ${price}  \r\n`;
    str += `--The total amount ordered is: ${amount} \r\n`;
    str += `--The type ordered is:         ${type} \r\n \r\n`;
  }

  customerNumber++;
  receipt.innerText += str;
}

function ordered() {
  let type = whichType.value;
  let amount = howMany.value;
  orderPizza(type, amount);
}
