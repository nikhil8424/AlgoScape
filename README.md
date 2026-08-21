# AlgoScape — Explainable AI for Agentic Product Discovery, Growth & Commerce

> **Target:** Razorpay AI Builder Internship 2026 — Track 1: AI Growth & Agentic Commerce  
> **Tagline:** Transparent, auditable, and growth-optimized multi-signal AI engine powering next-generation autonomous shopping agents with pure Python 3.10 & Streamlit.

---

## 📌 Executive Summary

Modern e-commerce search algorithms and emerging AI shopping agents operate as opaque "black boxes." They optimize single-dimension proxy metrics (such as sponsor bids or gross margin) while concealing the underlying decision logic from shoppers and merchant partners alike. This lack of transparency leads to:
1. **Consumer Distrust:** Users cannot verify why a specific product was ranked #1 or whether hidden sponsored incentives biased the choice.
2. **Merchant Inequity & High Gini Concentration:** Long-tail, artisan, and D2C challenger merchants suffer severe discovery suppression, while top-volume brands capture over 70% of impression share.
3. **Unchecked Algorithmic Disparities:** Subtle shifts in price sensitivity, fulfillment speed, or user location cause disproportionate ranking penalties without auditable safeguards.

**AlgoScape** solves this by introducing a **fully interpretable, multi-signal Agentic Commerce Engine**. It converts natural language shopper queries into structured intent vectors, computes exact linear feature attributions across 8 transparent ranking dimensions, visualizes the decision graph in interactive 3D topology, provides counterfactual fairness audits, and simulates business growth trade-offs across 1,000 synthetic shopping sessions — **with zero external API key requirements**.

---

## 🐍 Python Architecture (`algoscape/`)

AlgoScape is built with a pure Python 3.10 architecture powered by Streamlit:

```
algoscape/
├── app.py                   # Root Streamlit Entry Point
├── requirements.txt         # Pure Python dependencies
├── .env.example             # Optional environment configuration
├── README.md                # Project documentation
│
├── algoscape/
│   ├── ai/                  # Natural Language Intent Parser & Optional Gemini Fallback
│   ├── data/                # Typed models, Catalog (108 SKUs), 12 Merchants & Categories
│   ├── explainability/      # Waterfall feature attribution & pairwise rank comparisons
│   ├── fairness/            # Counterfactual sensitivity testing & disparity audits
│   ├── graph/               # Commerce Knowledge Graph topology & 3D visualizations
│   ├── growth/              # 1,000-session Monte Carlo simulator, Gini & Shannon entropy
│   ├── recommendation/      # 8-signal scoring, normalization & ranking strategies
│   └── ui/                  # Streamlit dashboards, tabs & interactive components
│
└── tests/
    └── test_parity.py       # Full mathematical & algorithmic verification test suite
```

---

## 🚀 Running AlgoScape

### 1. Install Dependencies
```bash
pip install -r requirements.txt
```

### 2. Run the Streamlit Application
```bash
streamlit run app.py
```

### 3. Run the Unit & Parity Test Suite
```bash
PYTHONPATH=. python3 tests/test_parity.py
```

---

## 🚀 Key Highlights & Innovations

- 🧠 **Autonomous Zero-API-Key Discovery:** Instant, zero-latency deterministic intent parser extracting budgets, categories, and constraints without requiring external Gemini API keys.
- ⚖️ **Mathematical Feature Attribution:** 8 explicit scoring signals (Intent Match, Semantic Fit, Offer Value, Price Fit, Quality Signal, Popularity, Recency, Merchant Reliability) with exact waterfall point breakdowns — zero hallucinated scores.
- 🔍 **"Why Recommended?" & Pairwise Comparator:** Instant explainability showing positive drivers, score constraints, and exact dimensional point spreads answering *"Why wasn't Product B ranked #1?"*
- 📈 **Growth & Trade-off Analytics:** Deterministic simulation engine computing Conversion Proxy Rate, CTR Proxy, Acceptance Rate, Shannon Diversity Entropy ($H$), and Gini Concentration Index ($\text{Gini}$).
- 🛡️ **Responsible AI & Counterfactual Audits:** Controlled single-variable sensitivity tests evaluating budget elasticity and fulfillment urgency biases.
- 🌐 **Interactive Commerce Knowledge Graph:** Relational topology interconnecting Users, Intents, Strategies, Categories, Products, Merchants, and Offers in 3D views.
- 💳 **Non-Custodial Payment Sandbox:** Architectural guardrail separating AI recommendation logic from payment execution.

---

## 📐 Exact Mathematical Formulation

### 1. Multi-Signal Linear Weighted Scoring
For candidate product $i$ and user intent $U$, the final score $S_i \in [0, 100]$ is:

$$S_i = \text{round}\left( \sum_{k=1}^{8} \bar{w}_k \cdot s_{ik} \right)$$

where $\bar{w}_k = \frac{w_k}{\sum_{j=1}^{8} w_j}$ and $s_{ik} \in [0, 100]$.

### 2. Gini Concentration Index
$$\text{Gini} = \frac{2 \sum_{j=1}^{n} j \cdot y_{(j)}}{n \sum_{j=1}^{n} y_{(j)}} - \frac{n + 1}{n}$$
where $y_{(1)} \le y_{(2)} \le \dots \le y_{(n)}$ are sorted impression counts across the catalog.

### 3. Normalized Shannon Diversity Index
$$H_{\text{norm}} = \frac{-\sum_{j=1}^{N} p_j \log_2(p_j)}{\log_2(N)}$$
where $p_j = \frac{\text{impressions}_j}{\text{total impressions}}$ and $N$ is catalog size.

