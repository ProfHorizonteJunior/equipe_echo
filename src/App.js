
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { DataClima } from './components/DataClima';

function App() {
  return (
 
      <BrowserRouter>
    <Routes>
      <Route path="/" element={<DataClima />} />
    </Routes>
    </BrowserRouter>
   
  );
}

export default App;
