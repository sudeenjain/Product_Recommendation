@'
import pandas as pd
import numpy as np
import os

def generate_mock_data():
    os.makedirs('data/raw', exist_ok=True)
    
    # Products
    products = pd.DataFrame({
        'product_id': range(1, 101),
        'name': [f'Product {i}' for i in range(1, 101)],
        'category': np.random.choice(['Electronics', 'Books', 'Clothing', 'Home'], 100),
        'description': [f'High quality item in category {np.random.choice(["A", "B", "C"])}' for _ in range(100)],
        'tags': ['premium, tech, new' for _ in range(100)]
    })
    
    # Users
    users = pd.DataFrame({
        'user_id': range(1, 21),
        'age': np.random.randint(18, 60, 20),
        'location': np.random.choice(['NY', 'CA', 'TX', 'FL'], 20)
    })
    
    # Interactions
    interactions = []
    for u in range(1, 21):
        num_inter = np.random.randint(5, 15)
        for _ in range(num_inter):
            interactions.append({
                'user_id': u,
                'product_id': np.random.randint(1, 101),
                'rating': np.random.randint(1, 6),
                'timestamp': pd.Timestamp.now() - pd.Timedelta(days=np.random.randint(0, 30))
            })
    
    inter_df = pd.DataFrame(interactions)
    
    products.to_csv('data/raw/products.csv', index=False)
    users.to_csv('data/raw/users.csv', index=False)
    inter_df.to_csv('data/raw/interactions.csv', index=False)
    print("Successfully generated mock data in data/raw/")

if __name__ == "__main__":
    generate_mock_data()
'@ | Out-File -FilePath scripts/seed_data.py -Encoding utf8