import { useState } from "react";

function Compteur() {
    const [compte,setCompte]=useState(0);

    function incrementer() {
        setCompte(compte+1);
        
    }
    return (  
        <div>
        <p>vous avez clicke : {compte}</p>
        <button onClick={incrementer}>Incrementer</button>
        </div>
    );
    
}

export default Compteur;