import React, { useState } from 'react'


function Message  ()  {

 const [name,setName] = useState("");
const [error,setError] = useState("");

  function handleSubmit(e){
    e.preventdefault();

    if(name === "") {
        setError(
            "Name is required"
        );
        return;
    }
    console.log(name);
  }
  return (
    <form action="handleSubmit">
      <label>Name:</label>

      <input type="text"
      placeholder='Enter name'
      value={name}
      onClick={(e) => setName(e.target.value)} 
      />
      <p>{error}</p>

      <button type='submit'>submit</button>

    </form>
  );
}

export default Message
