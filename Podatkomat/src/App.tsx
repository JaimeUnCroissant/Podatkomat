import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { RegisterPage } from './assets/pages/RegisterPage/Register';
import { LoginPage } from './assets/pages/LoginPage/Login';
import './App.css';

function App() {

  const Home = () => {
    return (
      <div style={{ textAlign: 'center', marginTop: '50px' }}>
        <h1>Witaj w Podatkomacie!</h1>

      </div>
    );
  };


  return (
    <div id="container">
      <BrowserRouter>
        <div id="navigation">
          <nav>
            <div id="displayFormLeft">
              <ul>
                <li><Link to="/">Home</Link></li>
              </ul>
            </div>
            <div id="displayFormRight">
              <ul>
                <li><Link to="/LoginPage">Zaloguj się</Link></li>
                <li><Link to="/RegisterPage">Rejestracja</Link></li>
              </ul>
            </div>
          </nav>
        </div>

        <div id="app">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/LoginPage" element={<LoginPage />} />
            <Route path="/RegisterPage" element={<RegisterPage />} />
            <Route path="*" element={<span>Błąd 404: Nie ma takiej strony</span>} />
          </Routes>
        </div>
      </BrowserRouter>
    </div>
  );
}

export default App;