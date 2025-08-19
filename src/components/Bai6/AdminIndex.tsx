import React from 'react'
import Header from './Header';
import Main from './Main';
import Menu from './Menu';
import Footer from './Footer';
import "../css/adminIndex.css";

export default function AdminIndex() {
  return (
    <div className="admin-index ">
      <Header />
      <p className="max-box">
        <Menu />
        <p className="min-box">
          <Main />
          <Footer />
        </p>
      </p>
    </div>
  );
}
