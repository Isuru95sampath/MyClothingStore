from pymongo import MongoClient

# Connect to local MongoDB
# Note: Ensure mongod is running on port 27017
client = MongoClient('mongodb://localhost:27017/')

# Select the database
db = client['clothing_store_db']

# Select the collection
products_collection = db['products']

# Clear existing products to avoid duplicates (Optional)
products_collection.delete_many({})

# Sample Data List
sample_products = [
    {
        "name": "Men's Casual Shirt",
        "price": "2500",
        "category": "Men",
        "image": "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=500&auto=format&fit=crop&q=60"
    },
    {
        "name": "Women's Summer Dress",
        "price": "3800",
        "category": "Women",
        "image": "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=500&auto=format&fit=crop&q=60"
    },
    {
        "name": "Denim Jacket",
        "price": "4500",
        "category": "Unisex",
        "image": "https://images.unsplash.com/photo-1576995853123-5a10305d93c0?w=500&auto=format&fit=crop&q=60"
    },
    {
        "name": "Running Shoes",
        "price": "5500",
        "category": "Shoes",
        "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&auto=format&fit=crop&q=60"
    }
]

# Insert data into MongoDB
products_collection.insert_many(sample_products)
print("Data added successfully!")