import numpy as np
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.cluster import KMeans

class TopicAnalyzer:
    def __init__(self, n_topics=5, random_state=42):
        self.n_topics = n_topics
        self.random_state = random_state
        self.vectorizer = None
        self.kmeans = None
        self.topic_names = {}

    def fit_transform(self, titles):
        titles = [str(x) if str(x).strip() else "video content" for x in titles]
        self.vectorizer = TfidfVectorizer(
            stop_words="english", max_features=3000, ngram_range=(1, 2), min_df=1
        )
        matrix = self.vectorizer.fit_transform(titles)
        k = max(1, min(self.n_topics, matrix.shape[0]))
        self.kmeans = KMeans(n_clusters=k, random_state=self.random_state, n_init=10)
        labels = self.kmeans.fit_predict(matrix)
        terms = self.vectorizer.get_feature_names_out()
        for topic_id, center in enumerate(self.kmeans.cluster_centers_):
            indices = np.argsort(center)[::-1][:5]
            words = [terms[i] for i in indices if center[i] > 0]
            self.topic_names[topic_id] = " / ".join(words[:4]) or f"Topic {topic_id}"
        return matrix, labels

    def transform(self, titles):
        return self.vectorizer.transform([str(x) for x in titles])

    def label_for(self, topic_id):
        return self.topic_names.get(int(topic_id), f"Topic {topic_id}")
