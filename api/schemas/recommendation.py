from pydantic import BaseModel
from typing import List, Optional, Dict, Any

class InsightStats(BaseModel):
    total_analyzed: int
    confidence_score: str
    top_feature_requested: str

class RecommendationItem(BaseModel):
    id: int
    product_id: str
    name: str
    price: float
    score: float
    review_count: int
    summary: str
    sentiment: str
    pros: List[str]
    cons: List[str]
    thumbnailImage: str = ""
    url: str = ""

class ReviewItem(BaseModel):
    profile_name: str
    score: float
    text: str
    summary: str

class ProductDetailResponse(BaseModel):
    product_id: str
    name: str = ""
    price: float = 0.0
    thumbnailImage: str = ""
    url: str = ""
    average_score: float
    total_reviews: int
    reviews: List[ReviewItem]

class RecommendationResponse(BaseModel):
    insights: dict
    items: List[RecommendationItem]
    suggested_searches: List[str] = []

class InteractionRequest(BaseModel):
    user_id: int
    item_id: int
    interaction_type: str
