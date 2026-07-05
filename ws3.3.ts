let stock: number[] = [15, 8, 20, 5, 30,4,9,30,74,6];

function getRestockList(inventory: number[]): number[] {
    let restockList: number[] = [];
    for (let i = 0; i < inventory.length; i++) {
        if (inventory[i] < 5) {
            restockList.push(inventory[i]);
        }
    }
    return restockList;
}
let restockList: number[] = getRestockList(stock);
console.log(`รายการสินค้าที่ต้องสั่งซื้อเพิ่ม: ${restockList}`);