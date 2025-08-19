import React from 'react'

export default function baitap1() {
    let course : string[] = ["HTML" , "CSS" , "JavaScript" , "ReactJS"];
  return (
    <div>
      <h1>Danh sách Khóa học :</h1>
        <ul>
           {course.map((items, index) => {
            return <li key={index}>{items}</li>
          })}
        </ul>
    </div>
  )
}
