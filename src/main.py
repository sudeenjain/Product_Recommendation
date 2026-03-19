import os
import sys
sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

import pickle
import pandas as pd
from src.data.dataset import generate_synthetic_data
from src.models.collaborative.matrix_factorization import SVDModel

def train_and_save():
    print("Generating synthetic data...")
    df, item_metadata, n_users, n_items = generate_synthetic_data(n_users=500, n_items=200, n_interactions=5000)
    
    project_root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    models_dir = os.path.join(project_root, "models")
    data_dir = os.path.join(project_root, "data")
    os.makedirs(models_dir, exist_ok=True)
    os.makedirs(data_dir, exist_ok=True)
    
    print("Saving Dataset and Item Metadata...")
    df.to_csv(os.path.join(data_dir, "interactions.csv"), index=False)
    item_metadata.to_csv(os.path.join(data_dir, "items.csv"), index=False)
    
    # Train SVD
    print("Training Matrix Factorization (SVD) Model...")
    svd = SVDModel()
    svd.fit(df)
    
    with open(os.path.join(models_dir, "svd_model.pkl"), "wb") as f:
        pickle.dump(svd, f)
    print("SVD Model Saved.")
    
    # Train NCF (Optional if TF is not installed)
    print("Training Neural CF Model...")
    try:
        from src.models.deep_learning.neural_cf import build_ncf
        ncf_model = build_ncf(n_users, n_items)
        
        # For binary crossentropy, map explicit ratings to implicit interactions (1)
        target = (df['rating'] > 0).astype(int).values
        
        ncf_model.fit(
            x=[df['user_idx'].values, df['item_idx'].values],
            y=target,
            epochs=10,
            batch_size=32,
            verbose=1
        )
        
        ncf_model.save(os.path.join(models_dir, "ncf_model.keras"))
        print("NCF Model Saved.")
    except ImportError:
        print("[WARNING] TensorFlow not installed. Skipping Neural CF model training. SVD Model is still available.")
    
    print("Pipeline Complete. Data and Models are ready to serve.")

if __name__ == "__main__":
    train_and_save()
