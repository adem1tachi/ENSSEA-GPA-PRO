import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import MainLayout from './components/MainLayout';
import Home from './pages/Home';
import YearSelection from './pages/YearSelection';
import Calculator from './pages/Calculator';
import Result from './pages/Result';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Home />} />
          <Route path="select-year" element={<YearSelection />} />
          <Route path="calculate" element={<Calculator />} />
          <Route path="result" element={<Result />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;

