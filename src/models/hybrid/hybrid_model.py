class HybridRecommender:
    def __init__(self, svd, ncf, content_sim, weights):
        self.svd = svd
        self.ncf = ncf
        self.content_sim = content_sim
        self.weights = weights

    def get_score(self, user_idx, item_idx):
        s1 = self.svd.predict(user_idx, item_idx)
        s2 = self.ncf.predict([user_idx, item_idx])
        # Weighted blend
        return (self.weights['collaborative'] * s1) + (self.weights['neural'] * s2)