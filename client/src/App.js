import {BrowserRouter,Routes,Route} from "react-router-dom"
import Add from "./components/add";
import Update from "./components/Update";
import Books from "./components/books";
import Welcome from "./components/Welcome";
import "./style.css"

function App() {
  return (
    <div className="App">
      <BrowserRouter>
      <Routes>
        <Route path ="/" element = {<Welcome/>}/>
        <Route path ="/books" element={<Books/>}/>
        <Route path ="/add" element={<Add/>}/>
        <Route path ="/update/:id" element={<Update/>}/>

        </Routes></BrowserRouter>
   
    </div>
  );
}

export default App;
