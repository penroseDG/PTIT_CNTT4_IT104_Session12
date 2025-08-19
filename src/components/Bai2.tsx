import React from 'react'

export default function Bai2() {
    const add = (a: number, b: number): number => {
    return a + b;
  };
  const subtract = (a: number, b: number): number => {
    return a - b;
  };
  const multiply = (a: number, b: number): number => {
    return a * b;
  };
  const divide = (a: number, b: number): number => {
    return a / b;
  };
  return (
    <div>
      <h1> Danh Sách kết quả </h1>
      <p>10 + 10 = {add(10, 10)}</p>
      <p>10 - 10 = {subtract(10, 10)}</p>
      <p>10 * 10 = {multiply(10, 10)}</p>
      <p>10 / 10 = {divide(10, 10)}</p>
    </div>
  );
}