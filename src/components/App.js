import React, { useState } from "react";
// import './../styles/App.css';
const App = () => {
  const [name1, setName1] = useState("");
  const [name2, setName2] = useState("");
  const [status, setStatus] = useState("");
  const obj = {
    1: "Friends",
    2: "Love",
    3: "Affection",
    4: "Marriage",
    5: "Enemy",
    0: "Siblings",
  };
  return (
    <div>
      <form>
        <input
          type="text"
          id="input1"
          name="name1"
          value={name1}
          onChange={(e) => setName1(e.target.value)}
        ></input>
        <input
          type="text"
          id="input2"
          value={name2}
          name="name2"
          onChange={(e) => setName2(e.target.value)}
        ></input>
        <button
          onClick={(e) => {
            e.preventDefault();
            if (name1 == "" || name2 == "") {
              setStatus("please enter valid input");
              return;
            }
            let n1 = name1.toLowerCase();
            let n2 = name2.toLowerCase();
            let arr1 = n1.split("");
            let arr2 = n2.split("");
            for (let i = 0; i < name1.length; i++) {
              if (arr2.includes(arr1[i])) {
                let index = arr2.indexOf(arr1[i]);
                arr1.splice(i, 1);
                arr2.splice(index, i);
                i--;
              }
            }
            let count = arr1.length + arr2.length;
            setStatus(obj[count % 6]);
          }}
          id="calculate_relationship"
          name="calculate_relationship"
        >
          Calculate Relationship Future
        </button>
        <button
          id="clear"
          name="clear"
          onClick={(e) => {
            e.preventDefault();
            setName1("");
            setName2("");
            setStatus("");
          }}
        >
          Clear
        </button>
      </form>
      <p>{status}</p>
    </div>
  );
};

export default App;
