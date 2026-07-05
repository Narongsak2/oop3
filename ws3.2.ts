function calculatePrice(price: number, discount: number): number {
    let afterDiscount= price - (price * discount/100);
    if(afterDiscount < 0) {
        return 0;

    }
    else {
        return afterDiscount;
    }
}

const Price1: number = 200;
let Price2: number = 500;
console.log(`ราคาสินค้าทั้งหมด: ${Price1} บาท ราคาสุทธิ์หลังหักส่วนลด: 
${(calculatePrice(Price1, 110))} บาท`);
console.log(`ราคาสินค้าทั้งหมด: ${Price2} บาท ราคาสุทธิ์หลังหักส่วนลด:
${(calculatePrice(Price2, 15))} บาท`);

