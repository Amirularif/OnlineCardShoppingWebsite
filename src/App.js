import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Home from './Pages/Home';
import Cart from './Pages/Cart';
import CardDetail from './Pages/CardDetail';
import GradedCards from './Pages/GradedCardPage';
import BoosterBoxes from './Pages/BoosterBoxes';
import MysteryPacks from './Pages/MysteryPacks';
import Login from './Pages/Login';
import Register from './Pages/Register';
import { AuthProvider } from './hooks/useAuth';
import { CartProvider } from './hooks/useCart';

function App() {
  return (
    <AuthProvider>
      <Router>
        <CartProvider>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/card/:id" element={<CardDetail />} />
            <Route path="/gradedcard" element={<GradedCards />} />
            <Route path="/booster" element={<BoosterBoxes />} />
            <Route path="/mystery" element={<MysteryPacks />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </CartProvider>
      </Router>
    </AuthProvider>
  );
}

export default App;
