import React from 'react';
import { Box, Button, Container, Typography } from '@mui/material';
import { useNavigate } from 'react-router-dom';

const Home = () => {
  const navigate = useNavigate();

  return (
    <Box>
      {/* Hero Section */}
      <div className="hero-section">
        <div className="hero-overlay"></div>
        <div className="hero-text">
          <h1 className="hero-title">Future of Fashion</h1>
          <p className="hero-subtitle">Discover your style with AI-powered recommendations</p>
          
          {/* Navigate to Shop Page on click */}
          <Button 
            variant="contained" 
            color="secondary" 
            size="large" 
            sx={{ mt: 3 }}
            onClick={() => navigate('/shop')}
          >
            Shop Now
          </Button>
        </div>
      </div>

      {/* Brief Introduction Section */}
      <Container sx={{ mt: 6, mb: 6, textAlign: 'center' }}>
        <Typography variant="h4" fontWeight="bold" gutterBottom>
          Why Choose Us?
        </Typography>
        <Typography variant="body1" color="text.secondary">
          We use advanced AI technology to curate the best fashion that fits your unique style.
        </Typography>
      </Container>
    </Box>
  );
};

export default Home;