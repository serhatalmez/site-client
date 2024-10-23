// "use client";
//
// import React, { useState } from "react";
// import "./CreditCard.scss";
// import Image from "next/image"; // Import corresponding styles
//
// const CreditCard = () => {
//   const [ticker, setTicker] = useState(0);
//   const [input, setInput] = useState({
//     depositAmount: 10000,
//     currency: "USD",
//     email: "",
//   });
//
//   // Computed property equivalent for USD amount
//   const usdAmount = () =>
//     (Math.floor((input.depositAmount / 1000) * 0.6 * 100) / 100).toFixed(2);
//
//   const commafy = (num: number) => {
//     return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
//   };
//
//   const handleValuePresentationChange = (
//     e: React.ChangeEvent<HTMLInputElement>
//   ) => {
//     let value = e.target.value;
//     const num = parseInt(value.split(",").join(""));
//     if (!isNaN(num)) {
//       setInput({ ...input, depositAmount: num });
//       setTicker(ticker + 1);
//     }
//   };
//
//   const restrictChars = (e: React.KeyboardEvent<HTMLInputElement>) => {
//     // Implement character restriction logic
//     const char = String.fromCharCode(e.which);
//     if (!/[0-9]/.test(char)) {
//       e.preventDefault();
//     }
//   };
//
//   return (
//     <div className="scoped-class-pages-cashier-deposit-creditcard">
//       <h5 className="depo-title">ADD FUNDS VIA CREDIT CARD</h5>
//       <p>
//         Enter your Email & the amount you want to deposit. Press “proceed” to
//         continue.
//       </p>
//
//       <div className="amount-options">
//         <div className="input-group gradient-border">
//           <div className="currency">
//             {/*<Image*/}
//             {/*  src={'/assets/img/app/single-coin.png'}*/}
//             {/*  alt="Single coin"*/}
//             {/*  width={300}*/}
//             {/*  height={200}*/}
//             {/*/>*/}
//           </div>
//           <label className="gradient-border">Deposit Amount</label>
//           <input
//             type="text"
//             value={commafy(input.depositAmount)}
//             onKeyPress={restrictChars}
//             onChange={handleValuePresentationChange}
//             placeholder="0"
//           />
//           <div className="usd-amount">$ {usdAmount()}</div>
//         </div>
//
//         <div className="currency">
//           <select
//             value={input.currency}
//             onChange={(e) => setInput({ ...input, currency: e.target.value })}
//           >
//             <option value="USD">$ USD</option>
//             <option value="EUR">€ EUR</option>
//           </select>
//         </div>
//       </div>
//
//       <div className="email-input input-group gradient-border nolabel">
//         <input
//           type="text"
//           value={input.email}
//           onChange={(e) => setInput({ ...input, email: e.target.value })}
//           placeholder="Enter your e-mail..."
//         />
//       </div>
//
//       <div className="general-button button-dark-blue gradient-border">
//         <span>PROCEED WITH PAYMENT</span>
//       </div>
//     </div>
//   );
// };
//
// export default CreditCard;
