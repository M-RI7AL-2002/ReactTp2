import React, { useState } from 'react'

export default function FormulaireNom() {
    const [nom,setNom]=useState("Jhon Doe")
    function handleChange(event) {
        setNom(event.target.value) 
    }
    function handleSubmit(event) {
    event.preventDefault();
    alert(`Le nom saisi est : ${nom}`);
  }
  return (
    <div>
        <form onSubmit={handleSubmit}>
        <label htmlFor="Nom">Nom: 
            <input type="text" value={nom} onChange={handleChange}/>
            <button type='submit'> Soummetre</button>
        </label>
        
        </form>
        
        </div>
  )
}

