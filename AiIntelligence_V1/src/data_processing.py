import pandas as pd
import numpy as np

ALIASES = {
    "video_id": ["video_id", "videoid", "id"],
    "title": ["title", "video_title"],
    "channel_title": ["channel_title", "channel", "creator", "channel_name"],
    "publish_time": ["publish_time", "published_at", "publish_date"],
    "trending_date": ["trending_date"],
    "views": ["views", "video_views", "view_count"],
    "likes": ["likes", "like_count"],
    "comment_count": ["comment_count", "comments", "comments_count"],
    "tags": ["tags"], "description": ["description"],
    "category_id": ["category_id", "category"]
}

def normalize_columns(df):
    df = df.copy()
    lookup = {str(c).strip().lower(): c for c in df.columns}
    rename = {}
    for standard, names in ALIASES.items():
        for name in names:
            if name in lookup:
                rename[lookup[name]] = standard
                break
    return df.rename(columns=rename)

def clean_data(raw_df):
    df = normalize_columns(raw_df)
    missing = [c for c in ["title", "views"] if c not in df.columns]
    if missing:
        raise ValueError("Required CSV columns missing: " + ", ".join(missing))
    original_rows = len(df)
    df["title"] = df["title"].fillna("").astype(str).str.strip()
    df = df[df["title"] != ""].copy()

    for col in ["views", "likes", "comment_count", "category_id"]:
        if col not in df: df[col] = 0
        df[col] = pd.to_numeric(df[col], errors="coerce").fillna(0)

    for col in ["video_id", "channel_title", "publish_time", "trending_date",
                "tags", "description"]:
        if col not in df: df[col] = ""

    if df["video_id"].astype(str).str.strip().ne("").any():
        if df["trending_date"].astype(str).str.strip().ne("").any():
            df = df.sort_values("trending_date")
        df = df.drop_duplicates("video_id", keep="last")

    df["publish_datetime"] = pd.to_datetime(df["publish_time"], errors="coerce", utc=True)
    df["publish_hour"] = df["publish_datetime"].dt.hour.fillna(12).astype(int)
    df["publish_day"] = df["publish_datetime"].dt.dayofweek.fillna(3).astype(int)
    df["title_length"] = df["title"].str.len()
    df["description_length"] = df["description"].astype(str).str.len()
    df["tag_count"] = df["tags"].astype(str).apply(
        lambda x: 0 if x.strip() in ("", "[none]") else len(x.split("|"))
    )
    df["engagement_rate"] = (
        (df["likes"] + df["comment_count"]) / df["views"].clip(lower=1)
    ).clip(0, 1)
    df = df.replace([np.inf, -np.inf], np.nan).reset_index(drop=True)

    report = {
        "input_rows": original_rows, "clean_rows": len(df),
        "removed_rows": original_rows - len(df),
        "unique_channels": int(df["channel_title"].nunique())
    }
    return df, report
