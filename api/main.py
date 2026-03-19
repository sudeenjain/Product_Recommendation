import uvicorn
from fastapi import FastAPI, HTTPException, Query
from fastapi.middleware.cors import CORSMiddleware
from api.services.recommendation_service import RecService
from api.schemas.recommendation import RecommendationResponse, InteractionRequest

app = FastAPI(title="x.ai Style Recommendation Engine API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], 
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

service = RecService()

@app.get("/api/recommend", response_model=RecommendationResponse)
async def recommend(user_id: int = 1, query: str = Query("", description="Search query")):
    try:
        recs = service.get_user_recs(user_id, search_query=query)
        return recs
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/api/add_interaction")
async def interact(data: InteractionRequest):
    service.update_interactions(data.dict()) 
    return {"status": "success", "message": "Interaction logged"}

@app.get("/api/product/{product_id}")
async def get_product(product_id: str):
    details = service.get_product_details(product_id)
    if not details:
        raise HTTPException(status_code=404, detail="Product not found in dataset")
    return details

if __name__ == "__main__":
    uvicorn.run(app, host="127.0.0.1", port=8001)