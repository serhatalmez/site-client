// "use client";
//
// import React, { useState, useEffect } from "react";
// import QRCode from "qrcode.react"; // QRCode rendering in React
// import Image from "next/image";
// import "./Crypto.scss"; // Import corresponding styles
//
// const Crypto = () => {
//   const [ticker, setTicker] = useState(0);
//   const [input, setInput] = useState({
//     depositAmount: 10000,
//     currency: "USD",
//     email: "",
//   });
//   const [cryptoRate, setCryptoRate] = useState(0);
//   const [walletData, setWalletData] = useState({
//     address: "wallet_address_here", // This needs to be fetched dynamically
//   });
//
//   // Computed Property Equivalent
//   const usdAmount = () =>
//     (Math.floor((input.depositAmount / 1000) * 0.6 * 100) / 100).toFixed(2);
//
//   const commafy = (num: number) => {
//     return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
//   };
//
//   return (
//     <div className="scoped-class-pages-cashier-deposit-crypto">
//       <div className="position-relative">
//         <div className={`flex flex-col gap-2`}>
//           <div className="price-box-wrapper">
//             {/* Rendering multiple currencies */}
//             {["BTC", "ETH"].map((currency) => (
//               <div className="price-box" key={currency}>
//                 {/*<Image*/}
//                 {/*  src={`@/assets/img/cashier/deposit/crypto/${currency.toLowerCase()}-logo.png`}*/}
//                 {/*  alt={`${currency} logo`}*/}
//                 {/*  width={300}*/}
//                 {/*  height={200}*/}
//                 {/*/>*/}
//                 <div className="content">
//                   <span className="amount">
//                     $ {commafy(cryptoRate).replace(",", ".")}
//                   </span>
//                   <div className="currency">
//                     {/*<Image src="@/assets/img/app/greeny.gif" alt="Greeny"*/}
//                     {/*       width={300}*/}
//                     {/*       height={200}/>*/}
//                     {currency} PRICE
//
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>
//           <h5 className="depo-title">ADD FUNDS VIA CRYPTO</h5>
//           <p>
//             Send any amount of the selected crypto to the address below and
//             receive site balance.
//           </p>
//
//           <div className="wallet-data">
//             <div className="qr">
//               <QRCode value={walletData.address} size={130} />
//             </div>
//
//             <div className="content">
//               <p>
//                 Only send {input.currency} to this address, 1 confirmation(s)
//                 required.
//               </p>
//
//               <div className="input-group-flex">
//                 <div
//                   className="flex-img-wrap top-half-fade"
//                   style={{ background: "color_value_here" }}
//                 >
//                   {/*<Image*/}
//                   {/*  src={`@/assets/img/cashier/deposit/method-crypto-${input.currency.toLowerCase()}.png`}*/}
//                   {/*  alt="Crypto method"*/}
//                   {/*  width={300}*/}
//                   {/*  height={200}*/}
//                   {/*/>*/}
//                 </div>
//                 <input
//                   id="walletAddr"
//                   type="text"
//                   value={walletData.address}
//                   readOnly
//                 />
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };
//
// export default Crypto;
