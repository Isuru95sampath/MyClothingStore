import React, { useState, useEffect } from 'react';
// Import useNavigate for navigation
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Container, Grid, Card, CardMedia, CardContent, Typography, Button, Box, Chip, CircularProgress, Alert } from '@mui/material';

const Shop = () => {
  // Initialize the navigate hook
  const navigate = useNavigate();

  // --- STATE MANAGEMENT ---
  // Store products fetched from the database
  const [products, setProducts] = useState([]);
  
  // Store loading status (True = still loading, False = finished loading)
  const [loading, setLoading] = useState(true);
  
  // Store error messages if something goes wrong
  const [error, setError] = useState(null);

  // --- FETCH DATA FROM BACKEND ---
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        // Request data from our Python Flask Server
        const response = await axios.get('http://localhost:5000/products');
        
        // Update state with the received data
        setProducts(response.data);
        
        // Stop the loading spinner
        setLoading(false);
      } catch (err) {
        console.error("Error fetching products:", err);
        setError("Failed to load products. Please ensure the backend is running.");
        setLoading(false);
      }
    };

    fetchProducts();
  }, []); // Empty dependency array [] means this runs once when the page loads

  // Function to handle card click
  const handleProductClick = (id) => {
    navigate(`/product/${id}`);
  };

  return (
    <Container sx={{ mt: 4, mb: 6 }}>
      <Typography variant="h4" gutterBottom sx={{ fontWeight: 'bold', mb: 4 }}>
        All Products (From Database)
      </Typography>

      {/* Show Loading Spinner while fetching data */}
      {loading && (
        <Box display="flex" justifyContent="center" my={5}>
          <CircularProgress />
        </Box>
      )}

      {/* Show Error Message if connection fails */}
      {error && (
        <Alert severity="error" sx={{ mb: 3 }}>
          {error}
        </Alert>
      )}

      {/* Show Products Grid */}
      {!loading && !error && (
        <Grid container spacing={4}>
          {products.map((product) => (
            <Grid item key={product._id} xs={12} sm={6} md={3}>
              <Card 
                className="product-card"
                // Add cursor pointer to indicate it is clickable
                sx={{ cursor: 'pointer' }}
                // Navigate to product details page on click
                onClick={() => handleProductClick(product._id)}
              >
                <CardMedia
                  component="img"
                  height="280"
                  // If image URL is missing, use a placeholder
                  image={product.image || "https://via.placeholder.com/280"}
                  alt={product.name}
                />
                <CardContent>
                  <Box display="flex" justifyContent="space-between" alignItems="center" mb={1}>
                    <Chip label={product.category} size="small" color="primary" variant="outlined" />
                    <Typography className="price-tag">Rs. {product.price}</Typography>
                  </Box>
                  
                  <Typography gutterBottom variant="h6" component="div" sx={{ fontSize: '1rem', fontWeight: 600 }}>
                    {product.name}
                  </Typography>
                  
                  {/* Note: Clicking the button will also trigger the card click event. 
                      You can use e.stopPropagation() if you want to prevent that. */}
                  <Button variant="contained" fullWidth sx={{ mt: 2, background: '#2c3e50' }}>
                    Add to Cart
                  </Button>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}
    </Container>
  );
};

export default Shop;