from flask import Flask, jsonify, request
from flask_cors import CORS
from pymongo import MongoClient
from bson.objectid import ObjectId

app = Flask(__name__)
# Allow the Frontend (React) to talk to this Backend
CORS(app)

# --- DATABASE CONNECTION ---
# Connect to the MongoDB server running on your computer
# Note: Ensure 'mongod' is running in a separate terminal
try:
    client = MongoClient('mongodb://localhost:27017/')
    db = client['clothing_store_db']
    products_collection = db['products']
    print("Connected to MongoDB Successfully!")
except Exception as e:
    print("Error connecting to MongoDB:", e)

# --- API ROUTES ---

# Route 1: Get all products
@app.route('/products', methods=['GET'])
def get_products():
    products = []
    try:
        # Fetch all documents from the 'products' collection
        for product in products_collection.find():
            products.append({
                '_id': str(product['_id']),  # Convert ObjectId to string
                'name': product['name'],
                'price': product['price'],
                'image': product['image'],
                'category': product['category']
            })
        return jsonify(products)
    except Exception as e:
        return jsonify({"error": str(e)}), 500

# Route 2: Add a new product (For testing purposes)
@app.route('/add-product', methods=['POST'])
def add_product():
    data = request.json
    new_product = {
        'name': data['name'],
        'price': data['price'],
        'image': data['image'],
        'category': data['category']
    }
    result = products_collection.insert_one(new_product)
    return jsonify({'message': 'Product added successfully!', 'id': str(result.inserted_id)})

# Route 3: Get a Single Product by ID
@app.route('/products/<id>', methods=['GET'])
def get_product(id):
    try:
        # Search for the product in MongoDB using its unique ID
        product = products_collection.find_one({'_id': ObjectId(id)})
        
        if product:
            return jsonify({
                '_id': str(product['_id']),
                'name': product['name'],
                'price': product['price'],
                'image': product['image'],
                'category': product['category'],
                # We can add more details later like description, sizes, etc.
                'description': "This is a high-quality product made with premium materials. Perfect for any occasion." 
            })
        else:
            return jsonify({"error": "Product not found"}), 404
            
    except Exception as e:
        return jsonify({"error": "Invalid ID format"}), 400

# Start the Server
if __name__ == '__main__':
    app.run(debug=True, port=5000)  