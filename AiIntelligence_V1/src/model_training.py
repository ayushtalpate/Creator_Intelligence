
import numpy as np
from scipy.sparse import hstack, csr_matrix

from sklearn.ensemble import RandomForestRegressor
from sklearn.model_selection import train_test_split
from sklearn.metrics import (
    mean_absolute_error,
    mean_squared_error,
    r2_score
)
from sklearn.impute import SimpleImputer


NUMERIC_FEATURES = [
    "publish_hour",
    "publish_day",
    "title_length",
    "description_length",
    "tag_count",
    "topic_id"
]


def train_model(text_matrix, df):

    if len(df) < 10:
        raise ValueError("At least 10 cleaned video rows are required.")

    # 1. Extract numerical features
    numeric_df = df[NUMERIC_FEATURES].copy()

    # Convert all columns to numeric values
    for col in NUMERIC_FEATURES:
        numeric_df[col] = (
            __import__("pandas").to_numeric(
                numeric_df[col], errors="coerce"
            )
        )

    # Replace infinite values with NaN
    numeric_df = numeric_df.replace(
        [np.inf, -np.inf], np.nan
    )

    numeric_values = numeric_df.to_numpy(dtype=float)

    # 2. Target variable: log(1 + views)
    y = np.log1p(
        df["views"].astype(float).to_numpy()
    )

    # 3. Split indices first to avoid preprocessing leakage
    indices = np.arange(len(df))

    train_idx, test_idx = train_test_split(
        indices,
        test_size=0.2,
        random_state=42
    )

    # 4. Impute missing numerical values
    imputer = SimpleImputer(
        strategy="median",
        keep_empty_features=True
    )

    numeric_train = imputer.fit_transform(
        numeric_values[train_idx]
    )

    numeric_test = imputer.transform(
        numeric_values[test_idx]
    )

    # 5. Combine TF-IDF and numerical features
    X_train = hstack([
        text_matrix[train_idx],
        csr_matrix(numeric_train)
    ], format="csr")

    X_test = hstack([
        text_matrix[test_idx],
        csr_matrix(numeric_test)
    ], format="csr")

    y_train = y[train_idx]
    y_test = y[test_idx]

    # 6. Train Random Forest
    model = RandomForestRegressor(
        n_estimators=200,
        max_depth=12,
        min_samples_leaf=2,
        random_state=42,
        n_jobs=-1
    )

    model.fit(X_train, y_train)

    # 7. Prediction
    pred_log = model.predict(X_test)

    pred_views = np.expm1(pred_log).clip(min=0)
    actual_views = np.expm1(y_test).clip(min=0)

    # 8. Model evaluation
    metrics = {
        "MAE_views": float(
            mean_absolute_error(actual_views, pred_views)
        ),
        "RMSE_views": float(
            np.sqrt(mean_squared_error(actual_views, pred_views))
        ),
        "R2_log_scale": float(
            r2_score(y_test, pred_log)
        ),
        "test_rows": len(y_test)
    }

    return model, metrics
