// ternary operator
// export default function ToDO({ Title, name, price, stock }) {
//   return stock === true ? (
//     <div
//       style={{
//         border: "1px solid green",
//         padding: "10px",
//         margin: "10px",
//         width: "500px",
//         height: "300px",
//       }}
//     >
//       <h1>{Title}</h1>
//       <p>Name: {name}</p>
//       <p>Price: {price}</p>
//       <p>Stock in: {stock.toString()}</p>
//     </div>
//   ) : (
//     <div
//       style={{
//         border: "1px solid red",
//         padding: "10px",
//         margin: "10px",
//         width: "500px",
//         height: "300px",
//       }}
//     >
//       <h1>{Title}</h1>
//       <p>Name: {name}</p>
//       <p>Price: {price}</p>
//       <p>Stock out: {stock.toString()}</p>
//     </div>
//   );
// }

// conditional rendering

// export default function ToDO({ Title, name, price, stock }) {
//   return (
//     stock && (
//       <div
//         style={{
//           border: "1px solid green",
//           padding: "10px",
//           margin: "10px",
//           width: "500px",
//           height: "300px",
//         }}
//       >
//         <h1>{Title}</h1>
//         <p>Name: {name}</p>
//         <p>Price: {price}</p>
//         <p>Stock in: {stock.toString()}</p>
//       </div>
//     )
//   );
// }

export default function ToDO({ Title, name, price, stock }) {
  return (
    stock || (
      <div
        style={{
          border: "1px solid green",
          padding: "10px",
          margin: "10px",
          width: "500px",
          height: "300px",
        }}
      >
        <h1>{Title}</h1>
        <p>Name: {name}</p>
        <p>Price: {price}</p>
        <p>Stock in: {stock.toString()}</p>
      </div>
    )
  );
}
