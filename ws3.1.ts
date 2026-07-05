//function calculateArea(width: number, height: number): number {
 //   return width * height;
//}

// ใช้แทน Function แบบปกติด้วย Arrow Function 
const calculateArea = (width: number, height: number): number => {
    return width * height;
}
let area: number = calculateArea(8, 10);
console.log(`พื้นที่สี่เหลี่ยมผืนผ้า: ${area} ตารางหน่วย`);
