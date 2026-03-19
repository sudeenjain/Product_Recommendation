def get_explanation(product, reason_type="content"):
    reasons = {
        "content": f"Because you like products in {product['category']}.",
        "collaborative": "Users with similar tastes also bought this.",
        "popular": "This is a trending item today!"
    }
    return reasons.get(reason_type)