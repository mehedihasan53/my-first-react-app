import "./App.css";
import ToDO from "./ToDo";

function App() {
  return (
    <>
      <ToDO Title="To Do List" name="pen" price="5tk" stock={false}></ToDO>
      <ToDO Title="To Do List" name="Book" price="50tk" stock={true}></ToDO>
      <ToDO
        Title="To Do List"
        name="Mobile"
        price="5000tk"
        stock={false}
      ></ToDO>
      <ToDO Title="To Do List" name="Bike" price="500000tk" stock={true}></ToDO>

      {/* <h1>React</h1>
      <Mobile name="Samsung" price="10000" model="S22" ></Mobile>
      <Mobile name="Apple" price="20000" model="Iphone 13"></Mobile>
      <Mobile name="Nokia" price="30000" model="Nokia 3310"></Mobile>
      <Mobile name="xiaomi" price="5000" model="xiaomi 10"></Mobile>
      <Mobile name="appo" price="30000" model="appo 13"></Mobile> */}
    </>
  );
}

// const {model, name, price}= {model: "xiaomi 10", name: "xiaomi", price: "5000"}

function Mobile({ model, name, price }) {
  // console.log(props);
  return (
    <div
      style={{
        border: "1px solid red",
        width: "500px",
        height: "200px",
        margin: "10px",
        padding: "10px",
      }}
    >
      <h1>{name} </h1>
      <p>Mobile Name: {model} </p>
      <p>Mobile Price:{price} </p>
    </div>
  );
}
export default App;
