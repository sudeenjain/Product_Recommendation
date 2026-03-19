from scipy.sparse.linalg import svds
import numpy as np
import pandas as pd

class SVDModel:
    def fit(self, df):
        pivot = df.pivot(index='user_idx', columns='item_idx', values='rating').fillna(0)
        u, sigma, vt = svds(pivot.values, k=20)
        self.preds = np.dot(np.dot(u, np.diag(sigma)), vt)
        self.pivot_df = pivot

    def predict(self, user_idx, item_idx):
        try:
            return self.preds[user_idx, item_idx]
        except:
            return 0.5 # Default middle ground