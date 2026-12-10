# Creator Intelligence – V1 Python Prototype

## Setup (Windows)
```powershell
py -m venv .venv
.venv\Scripts\Activate.ps1
python -m pip install --upgrade pip
pip install -r requirements.txt
```
If PowerShell activation is blocked, use Command Prompt:
```bat
.venv\Scripts\activate.bat
```

## Dataset
Download the YouTube Trending Videos dataset (India CSV, usually `INvideos.csv`):
https://www.kaggle.com/datasets/datasnaek/youtube-new

Upload the CSV in the app. Required columns: `title`, `views`.
Recommended: `video_id`, `trending_date`, `channel_title`, `publish_time`,
`likes`, `comment_count`, `tags`, `description`.

## Run
```powershell
streamlit run app.py
```
Open http://localhost:8501 if the browser does not open automatically.

## Modules
- `data_processing.py`: column mapping, cleaning, duplicate snapshot handling, feature creation.
- `topic_model.py`: TF-IDF text vectors and KMeans topic clusters.
- `model_training.py`: Random Forest regression baseline and metrics.
- `graph_builder.py`: cosine-similarity graph between topic cluster centroids.
- `recommendation.py`: simple illustrative topic opportunity score.
- `app.py`: Streamlit dashboard.

## Research limitations
- Trending data is a biased subset of YouTube videos.
- Target is cumulative views in the available CSV snapshot, not exactly 7-day views.
- Random train/test split is a basic demo evaluation, not strict future-time validation.
- Topic labels are automatic keywords and require human review.
- Opportunity weights are illustrative, not scientifically validated.
- Graph is a topic-similarity graph, not a complete knowledge graph.
- This V1 does not generate AI-written ideas.
For V2, collect consenting creator analytics with a fixed observation window, use time-aware
evaluation, improve topic labeling/features, validate scoring weights, and add SHAP.
