export {}
type Categoly = "Electronics" | "Clothing" | "Food";
interface product {
  id: number;
  name: string;
  category: Categoly;
  price: number;
}
let products: product[] = [
  { id: 1, name: "Smartphone", category: "Electronics", price: 69900 },
  { id: 2, name: "T-shirt", category: "Clothing", price: 1900 },
  { id: 3, name: "Laptop", category: "Electronics", price: 29900 },
  { id: 4, name: "Jeans", category: "Clothing", price: 2900 },
  { id: 5, name: "Pizza", category: "Food", price: 350 },



];
function filterCategory(category: Categoly) :product[] {
  let catlist = [];
  for (let i = 0; i < products.length; i++) {
    if (products[i].category === category) 
      catlist.push(products[i]);
  }
  return catlist;
}
console.log(filterCategory("Food"));