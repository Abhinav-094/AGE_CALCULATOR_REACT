import { useRef } from 'react';
import './style.css'
import { useState } from 'react';
function App() {
const age_calsi = useRef();
const [ISdisabled , setenabale] =  useState(true)
const input_value = useRef();
function input_value_check(event)
{
   if(event.target.value!="")
   {
     setenabale(false)
   }
}
//FINAL RESULT FUNCTION
  function final_result()
  {
    let dob = new Date(input_value.current.value);
    let today = new Date();
    let year = today.getFullYear() - dob.getFullYear();
    let month = today.getMonth() - dob.getMonth();
    let date = today.getDate() - dob.getDate();
    if(month<0)
    {
       year--;
       month+=12;
    }
    else if (date<0)
    {
      month--;
      date+= (new Date(today.getFullYear(),today.getMonth(), 0)).getDate()
    }
    age_calsi.current.innerHTML = `YOUR AGE IS  ${"<br></br>"} ${year} YEARS , ${month} MONTHS , ${date} DAYS`;
  }
  return (
    <>
      <div id="main_div">
        SELECT DOB :- &nbsp;&nbsp;&nbsp;
        <input type="date" ref={input_value} onChange={input_value_check}></input>
        <br></br>
        <br></br>
        <button onClick={final_result} disabled={ISdisabled}>CALCULATE AGE</button> <br></br>
        <br></br>
        <div ref={age_calsi} id='result'></div>
      </div>
    </>
  );
}
export default App
