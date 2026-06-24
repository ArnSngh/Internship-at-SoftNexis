import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar         from './components/Navbar';
import ProductList    from './components/ProductList';
import AddProduct     from './components/AddProduct';
import ProductDetail  from './components/ProductDetail';
import Login          from './components/Login';
import Register       from './components/Register';
import ProtectedRoute from './components/ProtectedRoute';
import './App.css';

function App() {
  return (
    <AuthProvider>
      <Router>
        <Navbar />
        <div className="container">
          <Routes>
            {/* Public */}
            <Route path="/"           element={<ProductList />} />
            <Route path="/product/:id" element={<ProductDetail />} />
            <Route path="/login"      element={<Login />} />
            <Route path="/register"   element={<Register />} />

            {/* Protected (Task 3) */}
            <Route
              path="/add"
              element={
                <ProtectedRoute>
                  <AddProduct />
                </ProtectedRoute>
              }
            />

            {/* Fallback */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
