"""
AlgoScape Python Bridge
Enables the web interface to query the authoritative Python 3.10 engine.
"""
import sys
import json
import os
from dataclasses import asdict

# Ensure project root is in sys.path
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from algoscape.ai.intent import extract_intent_from_query
from algoscape.recommendation.ranker import rank_products, compare_products
from algoscape.recommendation.scorer import score_product
from algoscape.recommendation.strategies import RANKING_STRATEGIES
from algoscape.growth.simulator import run_simulation_for_strategy
from algoscape.fairness.counterfactual import run_counterfactual_audit, PRECONFIGURED_COUNTERFACTUAL_SCENARIOS
from algoscape.graph.builder import build_commerce_knowledge_graph
from algoscape.data.catalog import CATALOG
from algoscape.data.merchants import MERCHANTS
from algoscape.data.categories import CATEGORIES
from algoscape.data.models import RankingWeights, UserIntent

def serialize(obj):
    if hasattr(obj, "__dataclass_fields__"):
        return asdict(obj)
    if isinstance(obj, (list, tuple)):
        return [serialize(x) for x in obj]
    if isinstance(obj, dict):
        return {k: serialize(v) for k, v in obj.items()}
    return obj

def handle_request(action: str, payload: dict):
    if action == "catalog":
        return {"products": [asdict(p) for p in CATALOG], "merchants": [asdict(m) for m in MERCHANTS], "categories": [asdict(c) for c in CATEGORIES]}
    
    elif action == "intent":
        query = payload.get("query", "")
        intent = extract_intent_from_query(query)
        return {"intent": asdict(intent)}
    
    elif action == "strategies":
        return {"strategies": [asdict(s) for s in RANKING_STRATEGIES]}
    
    elif action == "rank":
        intent_dict = payload.get("intent", {})
        intent = UserIntent(**intent_dict)
        weights_dict = payload.get("weights", {})
        weights = RankingWeights(**weights_dict)
        ranked = rank_products(CATALOG, intent, weights)
        return {"ranked": [asdict(r) for r in ranked]}
    
    elif action == "compare":
        intent_dict = payload.get("intent", {})
        intent = UserIntent(**intent_dict)
        weights_dict = payload.get("weights", {})
        weights = RankingWeights(**weights_dict)
        product_a_id = payload.get("productAId")
        product_b_id = payload.get("productBId")
        
        prod_a = next((p for p in CATALOG if p.id == product_a_id), CATALOG[0])
        prod_b = next((p for p in CATALOG if p.id == product_b_id), CATALOG[1])
        
        sp_a = score_product(prod_a, intent, weights)
        sp_b = score_product(prod_b, intent, weights)
        report = compare_products(sp_a, sp_b)
        return {"report": asdict(report)}
    
    elif action == "growth":
        strategy_id = payload.get("strategyId", "balanced")
        strategy_name = payload.get("strategyName", "Balanced Growth & Discovery")
        weights_dict = payload.get("weights", asdict(RANKING_STRATEGIES[0].weights))
        weights = RankingWeights(**weights_dict)
        sample_size = int(payload.get("sampleSize", 500))
        
        result = run_simulation_for_strategy(strategy_id, strategy_name, weights, CATALOG, sample_size)
        return {"simulation": asdict(result)}
    
    elif action == "fairness":
        intent_dict = payload.get("intent", {})
        intent = UserIntent(**intent_dict) if intent_dict else UserIntent(
            rawQuery="affordable wireless headphones for travel under ₹5,000",
            category="Electronics",
            subcategory="Headphones",
            purpose="Travel",
            budgetMax=5000.0,
            priorities=["Noise Cancelling"],
            constraints=[],
            preferredAttributes=[],
            urgency="Medium",
            extractedAt="",
            isAiExtracted=True
        )
        weights_dict = payload.get("weights", asdict(RANKING_STRATEGIES[0].weights))
        weights = RankingWeights(**weights_dict)
        
        results = []
        for scenario in PRECONFIGURED_COUNTERFACTUAL_SCENARIOS:
            audit_res = run_counterfactual_audit(scenario.id, intent, weights)
            results.append(asdict(audit_res))
        return {"audits": results}
    
    elif action == "graph":
        intent_dict = payload.get("intent", {})
        intent = UserIntent(**intent_dict) if intent_dict else UserIntent(
            rawQuery="affordable wireless headphones for travel under ₹5,000",
            category="Electronics",
            subcategory="Headphones",
            purpose="Travel",
            budgetMax=5000.0,
            priorities=["Noise Cancelling"],
            constraints=[],
            preferredAttributes=[],
            urgency="Medium",
            extractedAt="",
            isAiExtracted=True
        )
        weights_dict = payload.get("weights", asdict(RANKING_STRATEGIES[0].weights))
        weights = RankingWeights(**weights_dict)
        strategy = RANKING_STRATEGIES[0]
        
        ranked = rank_products(CATALOG, intent, weights)[:12]
        graph = build_commerce_knowledge_graph(intent, ranked, strategy)
        return {"graph": asdict(graph)}
    
    else:
        return {"error": f"Unknown action: {action}"}

if __name__ == "__main__":
    if len(sys.argv) > 1:
        action = sys.argv[1]
        payload = json.loads(sys.argv[2]) if len(sys.argv) > 2 else {}
        res = handle_request(action, payload)
        print(json.dumps(res))
    else:
        raw = sys.stdin.read()
        req = json.loads(raw) if raw else {}
        action = req.get("action", "catalog")
        payload = req.get("payload", {})
        res = handle_request(action, payload)
        print(json.dumps(res))
