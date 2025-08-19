import React from 'react'

export default function Bai3() {
    let user = {
        name : "Đào Trí Đức" ,
        gender : "nam" , 
        birth : "16/12/2004" ,
        email : "dudangdaide@gmail.com", 
        address : "180 Tay Mo "
    }
  return (
    <div>
        <h1> Thông tin cá nhân : </h1>
        <ul>
         <li>Họ và tên : <b>{user.name}</b></li>
         <li>Giới tính : <b>{user.gender}</b></li>
         <li>Ngày sinh : <b>{user.birth}</b></li>
         <li>Email : <b>{user.email}</b> </li>
         <li>Địa chỉ : <b>{user.address}</b></li>
        </ul>
    </div>
  )
}
