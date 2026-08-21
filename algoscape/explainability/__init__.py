"""
AlgoScape Explainability & Attribution Module
"""
from ..recommendation.ranker import compare_products
from ..recommendation.scorer import calculate_raw_signals, score_product

__all__ = ["compare_products", "calculate_raw_signals", "score_product"]
