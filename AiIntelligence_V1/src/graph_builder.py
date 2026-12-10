import networkx as nx
from sklearn.metrics.pairwise import cosine_similarity

def build_topic_graph(analyzer, threshold=0.10):
    graph = nx.Graph()
    if analyzer.kmeans is None: return graph
    centers = analyzer.kmeans.cluster_centers_
    similarities = cosine_similarity(centers)
    for topic_id, label in analyzer.topic_names.items():
        graph.add_node(topic_id, label=label)
    for i in range(len(centers)):
        for j in range(i + 1, len(centers)):
            score = float(similarities[i, j])
            if score >= threshold:
                graph.add_edge(i, j, weight=score)
    return graph
