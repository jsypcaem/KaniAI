"""
Data Preprocessing for KaniAI Triage System
Converts raw datasets into features for ML model training
"""

import pandas as pd
import numpy as np
from pathlib import Path
import json
from sklearn.preprocessing import LabelEncoder, StandardScaler
from typing import Tuple, Dict, List

class TriageDataProcessor:
    """Process patient data for triage model training."""

    def __init__(self, data_dir: str = "/Users/jayashre/Developer/VSC/KaniAI/dataset"):
        self.data_dir = Path(data_dir)
        self.scaler = StandardScaler()
        self.label_encoders = {}

    def load_raw_data(self) -> pd.DataFrame:
        """Load and combine all patient datasets."""
        print("Loading raw datasets...")

        datasets = []

        # Load triage outcomes
        if (self.data_dir / "triage_outcome_dataset.csv").exists():
            df_triage = pd.read_csv(self.data_dir / "triage_outcome_dataset.csv")
            datasets.append(df_triage)

        # Load patient demographics
        if (self.data_dir / "patient_demographics.csv").exists():
            df_demo = pd.read_csv(self.data_dir / "patient_demographics.csv")
            datasets.append(df_demo)

        # Load hospital visits
        if (self.data_dir / "hospital_visits_sample.csv").exists():
            df_visits = pd.read_csv(self.data_dir / "hospital_visits_sample.csv")
            datasets.append(df_visits)

        # Load medical history
        if (self.data_dir / "medical_history_summary.csv").exists():
            df_history = pd.read_csv(self.data_dir / "medical_history_summary.csv")
            datasets.append(df_history)

        if not datasets:
            print("No datasets found! Creating synthetic data...")
            return self._create_synthetic_data()

        # Merge datasets on patient ID
        merged_df = datasets[0]
        for df in datasets[1:]:
            merged_df = self._smart_merge(merged_df, df)

        print(f"Loaded {len(merged_df)} patient records")
        return merged_df

    def _smart_merge(self, df1: pd.DataFrame, df2: pd.DataFrame) -> pd.DataFrame:
        """Intelligently merge datasets."""
        common_cols = set(df1.columns) & set(df2.columns)
        if common_cols:
            merge_col = list(common_cols)[0]
            return pd.merge(df1, df2, on=merge_col, how='outer')
        return pd.concat([df1, df2], axis=1)

    def _create_synthetic_data(self, n_samples: int = 1000) -> pd.DataFrame:
        """Create realistic synthetic triage data."""
        np.random.seed(42)

        data = {
            'patient_id': range(1, n_samples + 1),
            'age': np.random.randint(5, 95, n_samples),
            'gender': np.random.choice(['M', 'F', 'Other'], n_samples),
            'heart_rate': np.random.normal(75, 15, n_samples).astype(int),
            'systolic_bp': np.random.normal(120, 20, n_samples).astype(int),
            'diastolic_bp': np.random.normal(80, 10, n_samples).astype(int),
            'temperature': np.random.normal(37.0, 0.8, n_samples),
            'oxygen_saturation': np.random.normal(97, 2, n_samples),
            'respiratory_rate': np.random.normal(16, 3, n_samples).astype(int),
            'pain_severity': np.random.randint(0, 11, n_samples),
            'symptom_chest_pain': np.random.choice([0, 1], n_samples, p=[0.7, 0.3]),
            'symptom_shortness_breath': np.random.choice([0, 1], n_samples, p=[0.8, 0.2]),
            'symptom_altered_mental': np.random.choice([0, 1], n_samples, p=[0.9, 0.1]),
            'symptom_severe_pain': np.random.choice([0, 1], n_samples, p=[0.75, 0.25]),
            'symptom_high_fever': np.random.choice([0, 1], n_samples, p=[0.7, 0.3]),
            'symptom_trauma': np.random.choice([0, 1], n_samples, p=[0.85, 0.15]),
            'comorbidity_diabetes': np.random.choice([0, 1], n_samples, p=[0.8, 0.2]),
            'comorbidity_hypertension': np.random.choice([0, 1], n_samples, p=[0.7, 0.3]),
            'comorbidity_heart_disease': np.random.choice([0, 1], n_samples, p=[0.85, 0.15]),
            'comorbidity_copd': np.random.choice([0, 1], n_samples, p=[0.9, 0.1]),
            'comorbidity_cancer': np.random.choice([0, 1], n_samples, p=[0.95, 0.05]),
            'arrival_mode_ambulance': np.random.choice([0, 1], n_samples, p=[0.7, 0.3]),
        }

        df = pd.DataFrame(data)

        # Create realistic ESI levels (1-5)
        df['esi_level'] = self._calculate_esi_level(df)

        print(f"Created synthetic dataset with {n_samples} samples")
        return df

    def _calculate_esi_level(self, df: pd.DataFrame) -> np.ndarray:
        """Calculate ESI level based on clinical criteria."""
        esi = np.ones(len(df), dtype=int)

        # ESI 1: Immediate threat to life
        esi[(df['altered_mental'] == 1) | (df['systolic_bp'] < 80) | (df['oxygen_saturation'] < 90)] = 1

        # ESI 2: High risk
        esi[(esi > 1) & ((df['chest_pain'] == 1) | (df['shortness_breath'] == 1) |
                         (df['severe_pain'] == 1) | (df['temperature'] > 39))] = 2

        # ESI 3: Moderate risk
        esi[(esi > 2) & ((df['pain_severity'] >= 5) | (df['heart_rate'] > 100) |
                         (df['respiratory_rate'] > 20))] = 3

        # ESI 4: Lower risk
        esi[(esi > 3) & (df['arrival_mode_ambulance'] == 0)] = 4

        # ESI 5: Minimal risk
        esi[(esi > 4)] = 5

        return esi

    def engineer_features(self, df: pd.DataFrame) -> pd.DataFrame:
        """Create engineered features for the model."""
        print("Engineering features...")

        # Encode categorical variables
        for col in ['gender']:
            if col in df.columns:
                le = LabelEncoder()
                df[f'{col}_encoded'] = le.fit_transform(df[col].fillna('Unknown'))
                self.label_encoders[col] = le

        # Create vital sign categories
        if 'heart_rate' in df.columns:
            df['hr_abnormal'] = ((df['heart_rate'] < 60) | (df['heart_rate'] > 100)).astype(int)

        if 'systolic_bp' in df.columns:
            df['bp_critical'] = (df['systolic_bp'] < 90).astype(int)
            df['bp_elevated'] = (df['systolic_bp'] > 140).astype(int)

        if 'temperature' in df.columns:
            df['fever'] = (df['temperature'] > 38.5).astype(int)
            df['hypothermia'] = (df['temperature'] < 36).astype(int)

        if 'oxygen_saturation' in df.columns:
            df['hypoxia'] = (df['oxygen_saturation'] < 94).astype(int)

        # Risk scoring
        risk_cols = [col for col in df.columns if col.startswith('symptom_') or col.startswith('comorbidity_')]
        df['risk_score'] = df[risk_cols].sum(axis=1)

        # Age risk groups
        if 'age' in df.columns:
            df['age_group_pediatric'] = (df['age'] < 18).astype(int)
            df['age_group_elderly'] = (df['age'] > 65).astype(int)

        print(f"Created {len([c for c in df.columns if c not in ['patient_id', 'gender']])} features")
        return df

    def create_training_set(self, df: pd.DataFrame) -> Tuple[np.ndarray, np.ndarray]:
        """Prepare features and labels for training."""
        print("Preparing training data...")

        # Define feature columns
        feature_cols = [
            'age', 'heart_rate', 'systolic_bp', 'diastolic_bp', 'temperature',
            'oxygen_saturation', 'respiratory_rate', 'pain_severity',
            'hr_abnormal', 'bp_critical', 'bp_elevated', 'fever', 'hypothermia',
            'hypoxia', 'risk_score', 'age_group_pediatric', 'age_group_elderly'
        ]

        # Add symptom and comorbidity columns
        feature_cols.extend([col for col in df.columns if col.startswith('symptom_')])
        feature_cols.extend([col for col in df.columns if col.startswith('comorbidity_')])
        feature_cols.append('arrival_mode_ambulance')

        # Filter to available columns
        available_cols = [col for col in feature_cols if col in df.columns]

        X = df[available_cols].fillna(0).values
        y = df['esi_level'].values if 'esi_level' in df.columns else np.ones(len(df), dtype=int)

        print(f"Feature matrix shape: {X.shape}")
        print(f"Label distribution: {np.bincount(y.astype(int))}")

        return X, y, available_cols

    def save_processed_data(self, X: np.ndarray, y: np.ndarray, feature_names: List[str]):
        """Save processed data for model training."""
        output_dir = self.data_dir / "processed"
        output_dir.mkdir(exist_ok=True)

        np.save(output_dir / "X_features.npy", X)
        np.save(output_dir / "y_labels.npy", y)

        with open(output_dir / "feature_names.json", 'w') as f:
            json.dump(feature_names, f)

        print(f"Saved processed data to {output_dir}")
        return output_dir


def main():
    """Run data preprocessing pipeline."""
    processor = TriageDataProcessor()

    # Load and process data
    df = processor.load_raw_data()
    df = processor.engineer_features(df)

    # Create training set
    X, y, feature_names = processor.create_training_set(df)

    # Save for training
    processor.save_processed_data(X, y, feature_names)

    print("\n✅ Data preprocessing complete!")
    print(f"Features: {len(feature_names)}")
    print(f"Samples: {len(X)}")
    print(f"ESI Distribution: {np.bincount(y.astype(int))}")


if __name__ == "__main__":
    main()
