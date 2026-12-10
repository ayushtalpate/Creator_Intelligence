import io
import matplotlib.pyplot as plt
import networkx as nx
import pandas as pd
import streamlit as st

from src.data_processing import clean_data
from src.topic_model import TopicAnalyzer
from src.model_training import train_model
from src.graph_builder import build_topic_graph
from src.recommendation import make_recommendations

st.set_page_config(page_title="Creator Intelligence V1", page_icon="c", layout="wide")
st.title("Creator Intelligence – V1 Prototype")
st.caption("CSV → Cleaning → TF-IDF → KMeans → Random Forest → Topic Graph → Opportunities")
# st.warning(
#     "Dataset warning: YouTube Trending CSV contains already-trending videos. "
#     "This prototype predicts the available cumulative views value, not fixed 7-day future views. "
#     "Demo scores are not guarantees."
# )

uploaded = st.sidebar.file_uploader("Upload YouTube CSV", type=["csv"])
n_topics = st.sidebar.slider("KMeans topic count", 2, 10, 5)

if uploaded is None:
    st.info("Upload INvideos.csv to begin. Minimum columns: title, views.")
    st.markdown("Recommended columns: video_id, trending_date, channel_title, "
                "publish_time, likes, comment_count, tags, description.")
    st.stop()

try:
    raw = pd.read_csv(io.BytesIO(uploaded.getvalue()))
    df, report = clean_data(raw)
except Exception as error:
    st.error(f"CSV error: {error}")
    st.stop()

if len(df) < 10:
    st.error("Please upload at least 10 valid rows.")
    st.stop()

with st.spinner("Running V1 analysis..."):
    analyzer = TopicAnalyzer(n_topics=n_topics)
    tfidf_matrix, topic_ids = analyzer.fit_transform(df["title"])
    df["topic_id"] = topic_ids
    model, metrics = train_model(tfidf_matrix, df)
    graph = build_topic_graph(analyzer)
    recommendations = make_recommendations(df, analyzer, model)

st.header("1. Dataset overview")
a, b, c, d = st.columns(4)
a.metric("Input rows", f"{report['input_rows']:,}")
b.metric("Clean rows", f"{report['clean_rows']:,}")
c.metric("Removed rows", f"{report['removed_rows']:,}")
d.metric("Unique channels", f"{report['unique_channels']:,}")
with st.expander("Preview cleaned data"):
    st.dataframe(df.head(30), use_container_width=True)

st.header("2. Topic discovery – TF-IDF + KMeans")
topic_table = df.groupby("topic_id").agg(
    Videos=("title", "count"),
    Average_views=("views", "mean"),
    Average_engagement=("engagement_rate", "mean")
).reset_index()
topic_table["Automatic topic label"] = topic_table.topic_id.map(analyzer.topic_names)
st.dataframe(topic_table, use_container_width=True)
fig, ax = plt.subplots(figsize=(10, 4))
ax.bar(topic_table["Automatic topic label"], topic_table["Videos"])
ax.set_ylabel("Number of videos")
ax.set_title("Videos in each discovered topic")
ax.tick_params(axis="x", rotation=25)
fig.tight_layout()
st.pyplot(fig)
plt.close(fig)

st.header("3. Performance baseline – Random Forest")
x, y, z = st.columns(3)
x.metric("MAE (views)", f"{metrics['MAE_views']:,.0f}")
y.metric("RMSE (views)", f"{metrics['RMSE_views']:,.0f}")
z.metric("R² (log scale)", f"{metrics['R2_log_scale']:.3f}")
st.caption(f"Random holdout test rows: {metrics['test_rows']}. This is a basic dataset benchmark, not future-time validation.")

st.header("4. Topic similarity graph – NetworkX")
pos = nx.spring_layout(graph, seed=42)
fig2, ax2 = plt.subplots(figsize=(9, 5))
nx.draw_networkx(
    graph, pos, labels=nx.get_node_attributes(graph, "label"),
    node_size=1800, font_size=7, ax=ax2
)
ax2.set_title("Similarity between topic clusters")
ax2.axis("off")
st.pyplot(fig2)
plt.close(fig2)

st.header("5. Creator content opportunities")
st.dataframe(recommendations, use_container_width=True)
st.caption("V1 opportunity weights are illustrative: 60% predicted demand, 25% lower topic competition, 15% historical engagement. V2 must validate these weights.")

st.header("6. Export")
st.download_button(
    "Download cleaned CSV",
    data=df.to_csv(index=False).encode("utf-8"),
    file_name="creator_intelligence_cleaned.csv",
    mime="text/csv"
)
st.success("V1 analysis completed.")
