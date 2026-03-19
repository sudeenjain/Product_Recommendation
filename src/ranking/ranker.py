import xgboost as xgb

class Reranker:
    def __init__(self):
        self.ranker = xgb.XGBRanker()

    def rerank(self, candidates, user_features):
        # features: [avg_user_rating, item_pop, hybrid_score]
        return self.ranker.predict(candidates)