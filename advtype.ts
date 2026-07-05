// type ยูเนี่ยน
let result: string | number;
result = "Done";
console.log(`result: ${result}`);
result = 100;
console.log(`result: ${result}`);

enum statuss {
  Activee,
  Probation,
  Rejected,
}
let studentstatus: statuss = statuss.Activee;
console.log(studentstatus);
studentstatus = statuss.Probation;
console.log(studentstatus);

//type เอเรียด
type id = string | number;
type user = {
  id: id;
  name: string;
}
let student: user = { id: 100, name: "Narongsak" };
console.log(student);

//อินเตอร์เฟส
interface student {
  id: number;
  name: string;
  stat: statuss;
  province: string;
}

let student1: student[] = [

  { id: 684245005, name: "narongsak", stat: statuss.Activee, province: "Nakhon Pathom" },
  { id: 684245006, name: "narong", stat: statuss.Probation, province: "Nakhon Pathom" },
  { id: 684245007, name: "nasak", stat: statuss.Rejected, province: "ratchaburi" },
];
for (const p of student1) {
  console.log(`รหัสนักศึกษา: ${p.id} 
  ชื่อ: ${p.name} 
  สถานะ: ${p.stat} 
  จังหวัด: ${p.province}`);
}