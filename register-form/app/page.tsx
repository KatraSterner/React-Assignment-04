"use client";
import { useState } from 'react';

export default function Home() {

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");

  const [display, setDisplay] = useState(false);

  function handleRegister (event) {
    event.preventDefault();

    // display values by navigating to new page?
    setDisplay(true);
  }


  return (
    <div className="flex flex-col items-center bg-slate-500 p-10">
      <form onSubmit={handleRegister} className="flex flex-col p-5 gap-3 max-w-md">
        <label>
          Name: 
          <input value={name} type="text" onChange={e => setName(e.target.value)} required className="bg-white m-1 px-1 text-slate-600 rounded-md w-full" />
        </label>

        <label>
          Email: 
          <input value={email} type="email" onChange={e => setEmail(e.target.value)} required className="bg-white m-1 px-1 text-slate-600 rounded-md w-full" />
        </label>

        <label>
          Phone Number: 
          <input value={phone} type="tel" onChange={e => setPhone(e.target.value)} required className="bg-white m-1 px-1 text-slate-600 rounded-md w-full" />
        </label>
        
        <button type="submit" className="bg-slate-300 text-slate-600 rounded-md hover:bg-slate-400 hover:text-slate-100 p-1 m-1">Submit</button>
      </form>

      { display && (
        <div className="m-5">
          <p>Congratulations {name}!</p>
          <p>You have successfully registered.</p>
          <p>Email: {email}</p>
          <p>Phone Number: {phone}</p>
        </div>
      )}
      

    </div>
  );
}
