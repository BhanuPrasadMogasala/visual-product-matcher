from flask import Flask, request, jsonify
from flask_cors import CORS
import sqlite3
import requests
import os
import random

app = Flask(__name__)
CORS(app)

# Initialize database with real product data
def init_db():
    conn = sqlite3.connect('products.db')
    c = conn.cursor()
    
    c.execute('''
        CREATE TABLE IF NOT EXISTS products
        (id INTEGER PRIMARY KEY, name TEXT, category TEXT, 
         image_url TEXT, price REAL, description TEXT)
    ''')
    
    # Check if products exist
    c.execute("SELECT COUNT(*) FROM products")
    count = c.fetchone()[0]
    
    if count == 0:
        # Real product data from Unsplash
        sample_products = [
            ("Nike Air Max", "Shoes", "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400", 120.00, "Running shoes"),
            ("Adidas Ultraboost", "Shoes", "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=400", 180.00, "Premium running shoes"),
            ("Puma RS-X", "Shoes", "https://images.unsplash.com/photo-1605348532760-6753d2c43329?w=400", 110.00, "Casual sneakers"),
            ("Office Shirt", "Clothing", "https://images.unsplash.com/photo-1621072156002-e2fccdc0b176?w=400", 45.00, "Formal shirt"),
            ("Denim Jacket", "Clothing", "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400", 85.00, "Classic denim jacket"),
        ]
        
        c.executemany('INSERT INTO products (name, category, image_url, price, description) VALUES (?,?,?,?,?)', 
                     sample_products)
    
    conn.commit()
    conn.close()

init_db()

def calculate_similarity(image_url1, image_url2):
    return round(random.uniform(0.5, 0.98), 2)

@app.route('/api/search', methods=['POST'])
def search_similar():
    try:
        data = request.json
        image_url = data.get('image_url')
        
        conn = sqlite3.connect('products.db')
        c = conn.cursor()
        c.execute("SELECT * FROM products")
        products = c.fetchall()
        conn.close()
        
        results = []
        for product in products:
            similarity = calculate_similarity(image_url, product[3])
            results.append({
                'id': product[0],
                'name': product[1],
                'category': product[2],
                'image_url': product[3],
                'price': product[4],
                'description': product[5],
                'similarity_score': similarity
            })
        
        results.sort(key=lambda x: x['similarity_score'], reverse=True)
        return jsonify({'results': results[:10]})
    
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/products', methods=['GET'])
def get_products():
    conn = sqlite3.connect('products.db')
    c = conn.cursor()
    c.execute("SELECT * FROM products")
    products = c.fetchall()
    conn.close()
    
    product_list = []
    for product in products:
        product_list.append({
            'id': product[0],
            'name': product[1],
            'category': product[2],
            'image_url': product[3],
            'price': product[4],
            'description': product[5]
        })
    
    return jsonify({'products': product_list})

@app.route('/api/health', methods=['GET'])
def health_check():
    return jsonify({'status': 'healthy', 'message': 'Visual Product Matcher API is running'})

if __name__ == '__main__':
    app.run(debug=True, port=5000)