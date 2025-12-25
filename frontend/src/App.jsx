import React from 'react';
// Import Router components
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';

import ProductDetails from './pages/ProductDetails';

// Import Material UI components
import { AppBar, Toolbar, Typography, Button } from '@mui/material';
import ShoppingBagIcon from '@mui/icons-material/ShoppingBag';

// Import our new Pages
import Home from './pages/Home';
import Shop from './pages/Shop';

// Import CSS
import './App.css';

function App() {
  return (
    <Router>
      <div className="app-container">
        
        {/* Navigation Bar - Stays constant on all pages */}
        <AppBar position="sticky" style={{ background: '#2c3e50' }}>
          <Toolbar>
            <ShoppingBagIcon sx={{ mr: 2 }} />
            
            {/* Logo links back to Home */}
            <Typography 
              variant="h6" 
              component={Link} 
              to="/" 
              sx={{ flexGrow: 1, fontWeight: 'bold', textDecoration: 'none', color: 'white' }}
            >
              AI FASHION HUB
            </Typography>
            
            {/* Navigation Links */}
            {/* We use 'component={Link}' to make Material UI Buttons work with React Router */}
            <Button color="inherit" component={Link} to="/">Home</Button>
            <Button color="inherit" component={Link} to="/shop">Shop</Button>
            <Button color="inherit">Login</Button>
          </Toolbar>
        </AppBar>

        {/* Route Definitions - This determines which page to show */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/shop" element={<Shop />} />
        </Routes>

        

      </div>
    </Router>
  );
}

export default App;