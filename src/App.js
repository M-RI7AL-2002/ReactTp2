import './App.css';
import Compteur from './Compteur';
import FormulaireNom from './FormulaireNom';
import MessageButton from './MessageButton';
import CompteurEffet from './CompteurEffet';
function App() {
  return (
    <div className="App">
     <Compteur></Compteur>

     <MessageButton></MessageButton>
     <FormulaireNom/>
     <CompteurEffet/>
    </div>
  );
}

export default App;
