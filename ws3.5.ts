export {}
enum Role {
  Admin,
  Editor,
  Viewer
}
interface User {
  username: string,
  email: string,
  role: Role
}
  function checkAccess(user: User){
    if(user.role === Role.Admin){
      console.log(` ${user.username} มีสิทธิ์เข้าถึงทั้งหมด`);
    } else if(user.role === Role.Editor){
      console.log(`${user.username} มีสิทธิ์แก้ไขเนื้อหา`);
      
    } else {
      console.log(`${user.username} มีสิทธิ์เข้าถึงเนื้อหาเท่านั้น`);
}
  }
const user1: User = {username: "narongsak", email: "narongsak@example.com", role: Role.Admin};
checkAccess(user1);
