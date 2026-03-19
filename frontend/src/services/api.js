const API_URL = "http://localhost:8000";

export const getRecommendations = async (userId) => {
    const response = await fetch(`${API_URL}/recommend/${userId}`);
    return await response.json();
};

export const trackClick = async (userId, productId) => {
    await fetch(`${API_URL}/add_interaction`, {
        method: 'POST',
        body: JSON.stringify({ user_id: userId, product_id: productId, type: 'click' })
    });
};