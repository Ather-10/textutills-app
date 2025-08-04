import './App.css';
// import About from './Components/About';
// import Alert from './Components/Alert';
import Navbar from './Components/Navbar';
import TextForm from './Components/TextForm';
/*
  NOTE: File name casing matters in imports.
  Change the import to match the actual file name:
*/

function App() {
  return (
    <>
    <Navbar/>
    { <div className="container my-3">
    <TextForm  heading="Enter a text for analyze "/>
    </div> }
    {/* <About/>
    <Alert/> */}
    
    </>
    
  );
}

export default App;
