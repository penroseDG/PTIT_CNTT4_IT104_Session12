// import React from 'react'

// export default function App() {
//   let fullname : string = "ducvipvcl" ;
//   let age : number = 21 ; 
//   let isActive : boolean = true ; 
//   let students : string[] = ["thu","linh","trang"] ;
//   let new_students = {
//     name : "ducvip" ,
//     age : 21, 
//     address : "hanoi"
//   }
//   let course : string[] = ["toan" , "van" , "anh"]
//   let score  = [
//     {
//       name : "hoa", 
//       math : 9 
//     } ,
//      {
//       name : "linh", 
//       math : 6 
//     } ,
//      {
//       name : "trang", 
//       math : 10 
//     }
//   ]
//   return (
//   <>
//     <div>
//         learn ReactJS !!!!
//         <p>name :{fullname} , age : {age}</p>
//         <p> list students : {students}</p>
//         <p>object : {JSON.stringify(new_students)}</p>
//         <p> danh sach mon hoc : </p>
//         <ul> 
//           {course.map((items, index) => {
//             return <li key={index}>{items}</li>
//           })}
//         </ul>
//         <p> danh sách học sinh :  </p>
//        <p> danh sách học sinh :  </p>
//   <ol>
//     {score.map((item, index) => {
//       return  <li key={index}>
//          name : {item.name}  Diem toan : {item.math}
//       </li>
//     })}
//   </ol>
//     </div>
//     <Baitap1></Baitap1>
// </>
//   )
// }
import React from 'react'
  import Baitap1 from '../src/components/Baitap1'
  import Bai2 from '../src/components/Bai2'
  import Bai3 from '../src/components/Bai3'
import Bai4 from '../src/components/Bai4'

export default function App() {
  return (
    <div>
      <Baitap1></Baitap1>
      <Bai2></Bai2>
      <Bai3></Bai3>
      <Bai4 color={'blue'}></Bai4>
    </div>
  )
}


