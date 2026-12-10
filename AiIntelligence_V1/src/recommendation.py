import numpy as np
import pandas as pd
from scipy.sparse import hstack, csr_matrix

def make_recommendations(df, analyzer, model, limit=8):
    stats = df.groupby("topic_id").agg(
        video_count=("views", "size"),
        avg_views=("views", "mean"),
        avg_engagement=("engagement_rate", "mean")
    ).reset_index()
    max_count = max(float(stats.video_count.max()), 1)
    max_views = max(float(stats.avg_views.max()), 1)
    max_eng = max(float(stats.avg_engagement.max()), 1e-9)
    rows = []

    for _, item in stats.iterrows():
        topic_id = int(item.topic_id)
        idea = f"New video idea: {analyzer.label_for(topic_id)}"
        text = analyzer.transform([idea])
        numeric = np.array([[12, 2, len(idea), 500, 5, topic_id]], dtype=float)
        features = hstack([text, csr_matrix(numeric)], format="csr")
        predicted = max(0.0, float(np.expm1(model.predict(features)[0])))
        demand = predicted / max_views
        low_competition = 1 - float(item.video_count) / max_count
        engagement = float(item.avg_engagement) / max_eng
        score = (0.60*demand + 0.25*low_competition + 0.15*engagement) * 100
        rows.append({
            "Topic": analyzer.label_for(topic_id),
            "Sample content idea": idea,
            "Videos in topic": int(item.video_count),
            "Historical avg views": round(float(item.avg_views)),
            "Predicted views (rough)": round(predicted),
            "Opportunity score (demo)": round(score, 2)
        })
    return pd.DataFrame(rows).sort_values(
        "Opportunity score (demo)", ascending=False
    ).head(limit)
