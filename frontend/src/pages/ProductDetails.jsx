import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Container, Grid, Typography, Button, Box, Chip, CircularProgress, Alert, Paper } from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';

const ProductDetails = () => {
  const { id } = useParams(); // Get the ID from the URL
  const navigate = useNavigate();
  
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProductDetails = async () => {
      try {
        const response = await axios.get(`http://localhost:5000/products/${id}`);
        setProduct(response.data);
        setLoading(false);
      } catch (err) {
        setError("Failed to load product details.");
        setLoading(false);
      }
    };

    fetchProductDetails();
  }, [id]);

  if (loading) return <Box display="flex" justifyContent="center" mt={10}><CircularProgress /></Box>;
  if (error) return <Alert severity="error" sx={{ mt: 5 }}>{error}</Alert>;
  if (!product) return <Alert severity="warning" sx={{ mt: 5 }}>Product not found!</Alert>;

  return (
    <Container sx={{ mt: 5, mb: 10 }}>
      {/* Back Button */}
      <Button startIcon={<ArrowBackIcon />} onClick={() => navigate('/shop')} sx={{ mb: 3 }}>
        Back to Shop
      </Button>

      <Paper elevation={3} sx={{ p: 4, borderRadius: '20px' }}>
        <Grid container spacing={5}>
          {/* Left Side: Image */}
          <Grid item xs={12} md={6}>
            <img 
              src={product.image} 
              alt={product.name} 
              style={{ width: '100%', borderRadius: '15px', objectFit: 'cover' }} 
            />
          </Grid>

          {/* Right Side: Details */}
          <Grid item xs={12} md={6}>
            <Chip label={product.category} color="primary" variant="outlined" sx={{ mb: 2 }} />
            
            <Typography variant="h3" fontWeight="bold" gutterBottom>
              {product.name}
            </Typography>
            
            <Typography variant="h4" color="secondary" sx={{ mb: 3 }}>
              Rs. {product.price}
            </Typography>

            <Typography variant="body1" paragraph sx={{ color: '#555', fontSize: '1.1rem' }}>
              {product.description}
            </Typography>

            {/* Buttons */}
            <Box mt={4} display="flex" gap={2}>
              <Button variant="contained" size="large" sx={{ py: 1.5, px: 4, background: '#2c3e50' }}>
                Add to Cart
              </Button>
              <Button variant="outlined" size="large" sx={{ py: 1.5, px: 4 }}>
                Buy Now
              </Button>
            </Box>
          </Grid>
        </Grid>
      </Paper>
    </Container>
  );
};

export default ProductDetails;