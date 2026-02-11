
let store = [
  { product: "Chocolate", price: 40 },
  { product: "Snacks", price: 100 },
  { product: "Namkeen", price: 80 },
  { product: "Cold Drink", price: 60 }
];


function getBill(items) {
  let total = 0;

  for (let i = 0; i < items.length; i++) {
    total += items[i].price;
  }

  return total;
}

console.log("Total Bill = ", getBill(store));



let expensiveProducts = store.filter(item => item.price > 50);

console.log("\nExpensive Products (Price > 50):");
console.log(expensiveProducts);


function addProduct(productName, productPrice) {
  store.push({ product: productName, price: productPrice });
  console.log(`\n Product Added: ${productName} ${productPrice}`);
}

addProduct("Biscuits", 30);

console.log("\n Updated Store List After Adding Product:");
console.log(store);


//remove product
function removeProduct(productName) {
  store = store.filter(item => item.product !== productName);
  console.log(`\n Product Removed: ${productName}`);
}

removeProduct("Namkeen");

console.log("\n Updated Store List After Adding Product:");
console.log(store);






let sortedStore = store.slice().sort((a, b) => a.price - b.price);

console.log("\nProducts Sorted by Price:");
console.log(sortedStore);

function applyDiscount(total, percent) {
  return total - (total * percent) / 100;
}

console.log("Bill after discount:", applyDiscount(getBill(store), 10));


// -------------------------------
// 8. Generate Receipt (Mini Project Output)
// -------------------------------
function generateReceipt() {
  console.log("\n===============================");
  console.log("     London Store Receipt");
  console.log("===============================");

  store.forEach((item, index) => {
    console.log(`${index + 1}. ${item.product} - ${item.price}`);
  });

  console.log("-------------------------------");
  console.log("Total Bill: ", getBill);

}

generateReceipt();
