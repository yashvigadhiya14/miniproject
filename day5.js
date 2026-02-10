//data processing

const store = [{ product: "chocolate", price: 40 }, { product: "snacks", price: 100 }, { product: "namkeen", price: 80 }]


function getbill(store1) {
  let total = 0

  for (let i = 0; i < store1.length; i++) {
    total += store1[i].price
  }
  return total
}

console.log(getbill(store))


let f1 = store.slice().filter(max => max.price > 50)
console.log(f1)