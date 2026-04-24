
import React from 'react'
import { useState, useEffect } from "react";
function Artistcategory({artistdata}) {
    let [data, setdata] = useState([]);
    let [search, setsearch] = useState("");
    let [filters, setfilter] = useState([]);
  
    let getdata = async () => {
      let response = await fetch("http://localhost:5000/artistcategory");
      let result = await response.json();
        setdata(result);
        
    };
  
    let artistfilter = (e) => {
      let val = e.target.value;
  
      setsearch(val);
      setfilter(val?data.filter((artist) => artist.type_name.toLowerCase().startsWith(val.toLowerCase())):[]);
    };
    console.log(search);
    useEffect(() => {
      getdata();
    }, []);
  
  
    let selectHandler=(c) => {
      setsearch(c.type_name);
      artistdata(c.id)
      setfilter([])
    }
  return (
    <div>
    <div class="">
      <input
        type="text"
        value={search}
        onChange={artistfilter}
        class="form-control rinput border"
        placeholder="Enter your artist"
      />
    </div>

    <div>
      {filters.map((c) => (
        <>
          <ul className="list-unstyled">
            <li className="text-dark" onClick={()=>{selectHandler(c)}}>{c.type_name}</li>
          </ul>
        </>
      ))}
    </div>
  </div>
  )
}

export default Artistcategory
