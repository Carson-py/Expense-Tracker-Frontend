import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Portifolio from './components/screens/main/Portifolio'
import Login from './components/screens/auth/Login'

function App() {
  return (
    <div className="App">
      <Router>  
        <Routes>
          <Route path='/' element={<Portifolio />} />
          <Route path="/login" element={<Login />} />
        </Routes>
      </Router>
    </div>
  );
}

export default App;
