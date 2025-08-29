import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Login from './Login';
import Pagemain from './pagemain';
import ProtectedRoute from './ProtectedRoute';

function App() {
  return (
    <div className="background">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route
            path="/pagemain"
            element={
              <ProtectedRoute>
                <Pagemain />
              </ProtectedRoute>
            }
          />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;