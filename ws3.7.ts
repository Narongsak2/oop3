interface Product {
  id: number;
  name: string;
  price: number;
}
type Status ="Available" | "Out of Stock";

function printProductSummary(product: Product, status: Status) {
    console.log(`Product: ${product.name} (ID: ${product.id})`);
    console.log(`Price: $${product.price}`);
    console.log(`Status: ${status}`);
}
const myProduct: Product = {
    id: 101,
    name: "Mechanical Keyboard",
    price: 89
};

printProductSummary(myProduct, "Available");