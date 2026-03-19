import pandas as pd
import numpy as np

def generate_synthetic_data(n_users=1000, n_items=500, n_interactions=10000, seed=42):
    np.random.seed(seed)
    users = np.random.randint(0, n_users, size=n_interactions)
    items = np.random.randint(0, n_items, size=n_interactions)
    ratings = np.random.randint(1, 6, size=n_interactions) # 1 to 5
    
    df = pd.DataFrame({
        'user_idx': users,
        'item_idx': items,
        'rating': ratings
    })
    
    # Remove duplicates by taking the max rating to simulate explicit feedback
    df = df.groupby(['user_idx', 'item_idx']).max().reset_index()
    
    # Ensure there are some basic item names for the recommendations
    item_metadata = pd.DataFrame({
        'item_idx': range(n_items),
        'name': [f"Item_{i} Concept" for i in range(n_items)],
        'category': [np.random.choice(['Tech', 'Lifestyle', 'Media', 'Education']) for _ in range(n_items)]
    })
    
    return df, item_metadata, n_users, n_items
