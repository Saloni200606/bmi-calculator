
import { useState } from 'react'
import './App.css'

function App() {
  
const [weight, setWeight] = useState();
const [height, setHeight] = useState();

const [msg, setMsg] = useState("");
const [bmi, setBmi] = useState("");

let getHeight = (event) => {
  console.log(event.target.value);
  setHeight(event.target.value);
}

let getWeight = (e) =>{
  console.log(e.target.value);
  setWeight(e.target.value);
}

//logic

let calBMI = (event) => {
  event.preventDefault();

  if(weight === 0 || height === 0){
    alert("please enter valid height nad weight");
  }

  else {
    let bmi = (weight/(height*height)*703);
    setBmi(bmi.toFixed(1)); //keep only 1 digit after decimal

    if(bmi < 18.5) {
      setMsg("you are underweight");
    }

    else if(bmi >= 18.5 && bmi < 25) {
      setMsg("you are a healthy weight")
    }

    else{
      setMsg("you are overweight");
    }
  }
}

//reload
let reload = () => {
  window.location.reload();
}

  return (
    <>
      <div className="App">
        <div className="container">
          <h2>BMI Calculator</h2>

          <form onSubmit={calBMI}>
            <div className='ht'>
              <label>Height (in)</label>
              <input type="text" placeholder="Enter your height" 
              value={height} onChange={getHeight}/>
            </div>

            <div>
              <label>Weight (ibs)</label>
              <input type="text" placeholder='Enter yoyr weight' 
              value={weight} onChange={getWeight}/>
            </div>

            <div>
              <button className='btn' type='submit'>Submit</button>

              <button className='btn btn-outline' 
              onClick={reload} type='button'>Reload</button>
            </div>

            <div className="center">
              <h3>Your BMI is : {bmi}</h3>
              <p>{msg}</p>
            </div>
          </form>
        </div>
      </div>
    </>
  )
}

export default App
