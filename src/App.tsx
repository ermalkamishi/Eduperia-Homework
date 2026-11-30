import {Routes, BrowserRouter, Route } from 'react-router-dom';
import SmartCounter from './exercises/SmartCounter';
// import Exercise2 from './exercises/exercise2';
// import Exercise3 from './exercises/exercise3';
// import Exercise4 from './exercises/exercise4';
// import Exercise5 from './exercises/exercise5';


function App() {
  return (
    <BrowserRouter>
      <Routes>
         <Route path="/smart-counter" element={<SmartCounter/>} />
        {/* <Route path="/exercise2" element={<Exercise2/>} />
        <Route path="/exercise3" element={<Exercise3/>} />
        <Route path="/exercise4" element={<Exercise4/>} />
        <Route path="/exercise5" element={<Exercise5/>} />  */}
      </Routes>
    </BrowserRouter>
  );
}

export default App;