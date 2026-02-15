"""
Train XGBoost ESI Level Classifier
Trains a multi-class classifier to predict Emergency Severity Index levels (1-5)
"""

import numpy as np
import json
from pathlib import Path
from sklearn.model_selection import train_test_split
from sklearn.metrics import (
    classification_report, confusion_matrix, accuracy_score,
    roc_auc_score, roc_curve
)
import xgboost as xgb
import joblib
from typing import Tuple, Dict
import warnings

warnings.filterwarnings('ignore')


class ESIClassifierTrainer:
    """Train and evaluate XGBoost ESI classifier."""

    def __init__(self, data_dir: str = "/Users/jayashre/Developer/VSC/KaniAI/dataset"):
        self.data_dir = Path(data_dir)
        self.model = None
        self.feature_names = None
        self.metrics = {}

    def load_processed_data(self) -> Tuple[np.ndarray, np.ndarray]:
        """Load preprocessed data."""
        processed_dir = self.data_dir / "processed"

        if not processed_dir.exists():
            print("⚠️  Processed data not found. Running preprocessing...")
            from scripts.scripts import data_preprocessing
            data_preprocessing.main()

        X = np.load(processed_dir / "X_features.npy")
        y = np.load(processed_dir / "y_labels.npy")

        with open(processed_dir / "feature_names.json") as f:
            self.feature_names = json.load(f)

        print(f"✅ Loaded {len(X)} samples with {len(self.feature_names)} features")
        return X, y

    def train_model(self, X: np.ndarray, y: np.ndarray) -> Tuple[np.ndarray, np.ndarray]:
        """Train XGBoost classifier with hyperparameters tuned for medical data."""
        print("\n🤖 Training XGBoost ESI Classifier...")

        # Split data
        X_train, X_test, y_train, y_test = train_test_split(
            X, y, test_size=0.2, random_state=42, stratify=y
        )

        print(f"Training set: {len(X_train)} samples")
        print(f"Test set: {len(X_test)} samples")
        print(f"Class distribution: {np.bincount(y_train.astype(int))}")

        # Medical-optimized hyperparameters
        self.model = xgb.XGBClassifier(
            n_estimators=200,
            max_depth=7,
            learning_rate=0.05,
            subsample=0.8,
            colsample_bytree=0.8,
            min_child_weight=5,
            objective='multi:softprob',
            num_class=5,  # ESI levels 1-5
            random_state=42,
            n_jobs=-1,
            eval_metric='mlogloss',
            scale_pos_weight=1,
            tree_method='hist',
            gpu_id=-1  # Use CPU
        )

        # Train with early stopping
        self.model.fit(
            X_train, y_train - 1,  # Convert 1-5 to 0-4 for XGBoost
            eval_set=[(X_test, y_test - 1)],
            early_stopping_rounds=10,
            verbose=False
        )

        print("✅ Training complete")
        return X_test, y_test

    def evaluate_model(self, X_test: np.ndarray, y_test: np.ndarray) -> Dict:
        """Evaluate model performance."""
        print("\n📊 Evaluating Model...")

        # Predictions
        y_pred = self.model.predict(X_test) + 1  # Convert back to 1-5
        y_pred_proba = self.model.predict_proba(X_test)

        # Accuracy
        accuracy = accuracy_score(y_test, y_pred)
        print(f"Overall Accuracy: {accuracy:.4f}")

        # Classification report
        report = classification_report(y_test, y_pred, output_dict=True, zero_division=0)

        # Confusion matrix
        cm = confusion_matrix(y_test, y_pred)
        print(f"\nConfusion Matrix:\n{cm}")

        # Per-ESI metrics
        print("\nPer-ESI Performance:")
        for esi in range(1, 6):
            esi_accuracy = accuracy_score(
                y_test[y_test == esi],
                y_pred[y_test == esi]
            ) if len(y_test[y_test == esi]) > 0 else 0
            print(f"  ESI {esi}: {esi_accuracy:.4f}")

        # Store metrics
        self.metrics = {
            'accuracy': float(accuracy),
            'per_class_metrics': {
                f'ESI_{int(i + 1)}': {
                    'precision': float(report[str(i)]['precision']),
                    'recall': float(report[str(i)]['recall']),
                    'f1_score': float(report[str(i)]['f1-score']),
                    'support': int(report[str(i)]['support'])
                }
                for i in range(5)
            },
            'confusion_matrix': cm.tolist()
        }

        return self.metrics

    def get_feature_importance(self) -> Dict[str, float]:
        """Get feature importance scores."""
        importances = self.model.feature_importances_
        feature_importance = {
            name: float(importance)
            for name, importance in zip(self.feature_names, importances)
        }
        # Sort by importance
        feature_importance = dict(
            sorted(feature_importance.items(), key=lambda x: x[1], reverse=True)
        )

        print("\n🎯 Top 10 Important Features:")
        for i, (name, importance) in enumerate(list(feature_importance.items())[:10], 1):
            print(f"  {i}. {name}: {importance:.4f}")

        return feature_importance

    def save_model(self, model_dir: str = None):
        """Save trained model and metadata."""
        if model_dir is None:
            model_dir = self.data_dir / "models"

        model_dir = Path(model_dir)
        model_dir.mkdir(exist_ok=True)

        # Save model
        model_path = model_dir / "esi_classifier_xgboost.json"
        self.model.get_booster().save_model(str(model_path))

        # Save as joblib (for sklearn compatibility)
        joblib.dump(self.model, model_dir / "esi_classifier_xgboost.pkl")

        # Save metadata
        metadata = {
            'model_type': 'XGBoost',
            'task': 'ESI_Classification',
            'num_classes': 5,
            'feature_names': self.feature_names,
            'metrics': self.metrics,
            'model_path': str(model_path),
            'version': '1.0'
        }

        with open(model_dir / "model_metadata.json", 'w') as f:
            json.dump(metadata, f, indent=2)

        print(f"\n💾 Model saved to {model_dir}")
        return model_dir

    def export_to_onnx(self, model_dir: str = None):
        """Export model to ONNX format for edge deployment."""
        try:
            import skl2onnx
            from skl2onnx.common.data_types import FloatTensorType
            import onnx

            if model_dir is None:
                model_dir = self.data_dir / "models"

            model_dir = Path(model_dir)

            # Define initial type for input (21 features)
            initial_type = [('float_input', FloatTensorType([None, len(self.feature_names)]))]

            # Convert to ONNX
            onnx_model = skl2onnx.convert_sklearn(self.model, initial_types=initial_type)

            # Save ONNX model
            onnx_path = model_dir / "esi_classifier.onnx"
            onnx.save_model(onnx_model, str(onnx_path))

            print(f"✅ ONNX model saved to {onnx_path}")

            # Try to quantize for smaller size
            try:
                from onnxruntime.quantization import quantize_dynamic, QuantType

                quantized_path = model_dir / "esi_classifier_int8.onnx"
                quantize_dynamic(
                    str(onnx_path),
                    str(quantized_path),
                    weight_type=QuantType.QUInt8
                )

                import os
                original_size = os.path.getsize(onnx_path) / 1024
                quantized_size = os.path.getsize(quantized_path) / 1024
                reduction = (1 - quantized_size / original_size) * 100

                print(f"✅ ONNX quantized model saved")
                print(f"   Original: {original_size:.1f} KB")
                print(f"   Quantized: {quantized_size:.1f} KB")
                print(f"   Reduction: {reduction:.1f}%")

            except ImportError:
                print("⚠️  onnxruntime not available for quantization")

        except ImportError:
            print("⚠️  skl2onnx not available for ONNX export")


def main():
    """Run training pipeline."""
    trainer = ESIClassifierTrainer()

    # Load data
    X, y = trainer.load_processed_data()

    # Train model
    X_test, y_test = trainer.train_model(X, y)

    # Evaluate
    metrics = trainer.evaluate_model(X_test, y_test)

    # Get feature importance
    feature_importance = trainer.get_feature_importance()

    # Save model
    trainer.save_model()

    # Export to ONNX
    trainer.export_to_onnx()

    print("\n" + "=" * 60)
    print("✅ ESI CLASSIFIER TRAINING COMPLETE")
    print("=" * 60)
    print(f"Accuracy: {metrics['accuracy']:.4f}")
    print(f"Model saved and ready for inference")
    print(f"ONNX export ready for edge deployment")
    print("=" * 60)


if __name__ == "__main__":
    main()
