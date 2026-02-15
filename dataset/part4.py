import pandas as pd
import numpy as np
from datetime import datetime
import random

# Set random seed for reproducibility
np.random.seed(42)
random.seed(42)

class DiseaseAssignmentGenerator:
    def __init__(self, patient_df, medical_history_df, visits_df):
        self.patient_df = patient_df
        self.medical_history_df = medical_history_df
        self.visits_df = visits_df
        self.disease_assignments = []
        
        # Define diseases with their properties
        self.diseases = {
            'Acute Coronary Syndrome': {
                'code': 'I20.0',
                'category': 'Cardiovascular',
                'suspected_system': 'Cardiovascular',
                'acuity': 'High',
                'severity_levels': ['Unstable Angina', 'NSTEMI', 'STEMI'],
                'severity_probs': [0.4, 0.35, 0.25],
                'age_risk': 0.03,  # Risk increase per year over 45
                'comorbidities': ['Hypertension', 'Diabetes', 'CAD'],
                'seasonal_factor': 1.2,  # Winter
                'typical_symptoms': ['chest pain', 'chest pressure', 'SOB', 'diaphoresis'],
                'mortality_risk': 0.08
            },
            'Stroke': {
                'code': 'I63.9',
                'category': 'Neurological',
                'suspected_system': 'Neurological',
                'acuity': 'High',
                'severity_levels': ['TIA', 'Ischemic', 'Hemorrhagic'],
                'severity_probs': [0.3, 0.5, 0.2],
                'age_risk': 0.04,
                'comorbidities': ['Hypertension', 'Diabetes', 'AFib'],
                'seasonal_factor': 1.1,
                'typical_symptoms': ['weakness', 'numbness', 'speech difficulty', 'facial droop'],
                'mortality_risk': 0.15
            },
            'Sepsis': {
                'code': 'A41.9',
                'category': 'Infectious',
                'suspected_system': 'Infectious',
                'acuity': 'High',
                'severity_levels': ['SIRS', 'Severe Sepsis', 'Septic Shock'],
                'severity_probs': [0.4, 0.35, 0.25],
                'age_risk': 0.02,
                'comorbidities': ['Diabetes', 'CKD', 'Immunocompromised'],
                'seasonal_factor': 1.3,
                'typical_symptoms': ['fever', 'confusion', 'hypotension', 'tachypnea'],
                'mortality_risk': 0.2
            },
            'Pneumonia': {
                'code': 'J18.9',
                'category': 'Respiratory',
                'suspected_system': 'Respiratory',
                'acuity': 'Medium',
                'severity_levels': ['Mild', 'Moderate', 'Severe'],
                'severity_probs': [0.3, 0.5, 0.2],
                'age_risk': 0.015,
                'comorbidities': ['COPD', 'Asthma', 'Diabetes'],
                'seasonal_factor': 1.5,  # Winter
                'typical_symptoms': ['cough', 'fever', 'sputum', 'chest pain'],
                'mortality_risk': 0.05
            },
            'Dengue': {
                'code': 'A90',
                'category': 'Infectious',
                'suspected_system': 'Infectious',
                'acuity': 'Medium',
                'severity_levels': ['Dengue Fever', 'Dengue Hemorrhagic', 'Dengue Shock'],
                'severity_probs': [0.7, 0.2, 0.1],
                'age_risk': 0.005,
                'comorbidities': [],
                'seasonal_factor': 1.8,  # Summer/Monsoon
                'typical_symptoms': ['fever', 'rash', 'body aches', 'headache'],
                'mortality_risk': 0.01
            },
            'Asthma Exacerbation': {
                'code': 'J45.901',
                'category': 'Respiratory',
                'suspected_system': 'Respiratory',
                'acuity': 'Medium',
                'severity_levels': ['Mild', 'Moderate', 'Severe'],
                'severity_probs': [0.4, 0.4, 0.2],
                'age_risk': -0.01,  # More common in younger
                'comorbidities': ['Asthma'],
                'seasonal_factor': 1.3,  # Spring/Fall
                'typical_symptoms': ['wheezing', 'SOB', 'cough', 'chest tightness'],
                'mortality_risk': 0.01
            },
            'Trauma': {
                'code': 'T07',
                'category': 'Trauma',
                'suspected_system': 'Trauma',
                'acuity': 'Variable',
                'severity_levels': ['Minor', 'Moderate', 'Major'],
                'severity_probs': [0.5, 0.3, 0.2],
                'age_risk': 0.01,  # Falls in elderly
                'comorbidities': ['Osteoporosis'],
                'seasonal_factor': 1.2,  # Summer
                'typical_symptoms': ['pain', 'swelling', 'bleeding', 'deformity'],
                'mortality_risk': 0.02
            },
            'Gastroenteritis': {
                'code': 'A09',
                'category': 'Gastrointestinal',
                'suspected_system': 'Gastrointestinal',
                'acuity': 'Low',
                'severity_levels': ['Mild', 'Moderate', 'Severe'],
                'severity_probs': [0.6, 0.3, 0.1],
                'age_risk': 0.005,
                'comorbidities': [],
                'seasonal_factor': 1.3,  # Summer
                'typical_symptoms': ['diarrhea', 'vomiting', 'nausea', 'abdominal pain'],
                'mortality_risk': 0.005
            },
            'Migraine': {
                'code': 'G43.909',
                'category': 'Neurological',
                'suspected_system': 'Neurological',
                'acuity': 'Low',
                'severity_levels': ['Without Aura', 'With Aura', 'Chronic'],
                'severity_probs': [0.5, 0.3, 0.2],
                'age_risk': -0.005,
                'comorbidities': ['Depression', 'Anxiety'],
                'seasonal_factor': 1.0,
                'typical_symptoms': ['headache', 'photophobia', 'nausea', 'aura'],
                'mortality_risk': 0.0
            },
            'Anxiety Attack': {
                'code': 'F41.0',
                'category': 'Mental Health',
                'suspected_system': 'Mental Health',
                'acuity': 'Low',
                'severity_levels': ['Mild', 'Moderate', 'Severe'],
                'severity_probs': [0.4, 0.4, 0.2],
                'age_risk': -0.01,
                'comorbidities': ['Anxiety', 'Depression'],
                'seasonal_factor': 1.0,
                'typical_symptoms': ['palpitations', 'SOB', 'fear', 'tremor'],
                'mortality_risk': 0.0
            },
            'Hypertensive Crisis': {
                'code': 'I16.9',
                'category': 'Cardiovascular',
                'suspected_system': 'Cardiovascular',
                'acuity': 'High',
                'severity_levels': ['Urgency', 'Emergency', 'Malignant'],
                'severity_probs': [0.5, 0.4, 0.1],
                'age_risk': 0.02,
                'comorbidities': ['Hypertension', 'CKD'],
                'seasonal_factor': 1.1,
                'typical_symptoms': ['headache', 'chest pain', 'SOB', 'vision changes'],
                'mortality_risk': 0.03
            },
            'Hypoglycemia': {
                'code': 'E16.2',
                'category': 'Endocrine',
                'suspected_system': 'Endocrine',
                'acuity': 'Medium',
                'severity_levels': ['Mild', 'Moderate', 'Severe'],
                'severity_probs': [0.5, 0.3, 0.2],
                'age_risk': 0.01,
                'comorbidities': ['Diabetes'],
                'seasonal_factor': 1.0,
                'typical_symptoms': ['sweating', 'tremor', 'confusion', 'weakness'],
                'mortality_risk': 0.01
            },
            'COPD Exacerbation': {
                'code': 'J44.1',
                'category': 'Respiratory',
                'suspected_system': 'Respiratory',
                'acuity': 'Medium',
                'severity_levels': ['Mild', 'Moderate', 'Severe'],
                'severity_probs': [0.3, 0.4, 0.3],
                'age_risk': 0.02,
                'comorbidities': ['COPD'],
                'seasonal_factor': 1.4,  # Winter
                'typical_symptoms': ['SOB', 'wheezing', 'cough', 'sputum'],
                'mortality_risk': 0.04
            },
            'Urinary Tract Infection': {
                'code': 'N39.0',
                'category': 'Infectious',
                'suspected_system': 'Infectious',
                'acuity': 'Low',
                'severity_levels': ['Uncomplicated', 'Complicated', 'Pyelonephritis'],
                'severity_probs': [0.6, 0.3, 0.1],
                'age_risk': 0.01,
                'comorbidities': ['Diabetes'],
                'seasonal_factor': 1.0,
                'typical_symptoms': ['dysuria', 'frequency', 'urgency', 'fever'],
                'mortality_risk': 0.001
            },
            'Fracture': {
                'code': 'T14.2',
                'category': 'Trauma',
                'suspected_system': 'Trauma',
                'acuity': 'Medium',
                'severity_levels': ['Simple', 'Displaced', 'Compound'],
                'severity_probs': [0.6, 0.3, 0.1],
                'age_risk': 0.02,
                'comorbidities': ['Osteoporosis'],
                'seasonal_factor': 1.2,
                'typical_symptoms': ['pain', 'swelling', 'deformity', 'inability to bear weight'],
                'mortality_risk': 0.005
            },
            'Pancreatitis': {
                'code': 'K85.9',
                'category': 'Gastrointestinal',
                'suspected_system': 'Gastrointestinal',
                'acuity': 'High',
                'severity_levels': ['Mild', 'Moderate', 'Severe'],
                'severity_probs': [0.4, 0.4, 0.2],
                'age_risk': 0.01,
                'comorbidities': ['Gallstones', 'Alcohol use'],
                'seasonal_factor': 1.1,
                'typical_symptoms': ['abdominal pain', 'nausea', 'vomiting', 'fever'],
                'mortality_risk': 0.05
            },
            'Appendicitis': {
                'code': 'K35.8',
                'category': 'Gastrointestinal',
                'suspected_system': 'Gastrointestinal',
                'acuity': 'High',
                'severity_levels': ['Acute', 'Perforated', 'Abscess'],
                'severity_probs': [0.7, 0.2, 0.1],
                'age_risk': -0.01,  # More common in young
                'comorbidities': [],
                'seasonal_factor': 1.0,
                'typical_symptoms': ['RLQ pain', 'nausea', 'fever', 'anorexia'],
                'mortality_risk': 0.001
            },
            'Cellulitis': {
                'code': 'L03.90',
                'category': 'Infectious',
                'suspected_system': 'Infectious',
                'acuity': 'Low',
                'severity_levels': ['Mild', 'Moderate', 'Severe'],
                'severity_probs': [0.5, 0.3, 0.2],
                'age_risk': 0.01,
                'comorbidities': ['Diabetes', 'PVD'],
                'seasonal_factor': 1.1,
                'typical_symptoms': ['redness', 'swelling', 'pain', 'warmth'],
                'mortality_risk': 0.001
            },
            'Pulmonary Embolism': {
                'code': 'I26.9',
                'category': 'Cardiovascular',
                'suspected_system': 'Cardiovascular',
                'acuity': 'High',
                'severity_levels': ['Low Risk', 'Submassive', 'Massive'],
                'severity_probs': [0.5, 0.3, 0.2],
                'age_risk': 0.02,
                'comorbidities': ['Cancer', 'Previous DVT', 'Obesity'],
                'seasonal_factor': 1.0,
                'typical_symptoms': ['SOB', 'chest pain', 'hemoptysis', 'tachycardia'],
                'mortality_risk': 0.15
            },
            'Dehydration': {
                'code': 'E86.0',
                'category': 'General',
                'suspected_system': 'General',
                'acuity': 'Low',
                'severity_levels': ['Mild', 'Moderate', 'Severe'],
                'severity_probs': [0.5, 0.3, 0.2],
                'age_risk': 0.02,
                'comorbidities': ['Diabetes', 'GI disorders'],
                'seasonal_factor': 1.3,  # Summer
                'typical_symptoms': ['thirst', 'dry mouth', 'fatigue', 'decreased urination'],
                'mortality_risk': 0.01
            }
        }
        
    def calculate_disease_probability(self, visit, patient, disease_name, disease_info):
        """Calculate probability of disease based on visit and patient factors"""
        prob = 0.5  # Base probability
        
        # Match suspected system
        if disease_info['suspected_system'] == visit['suspected_system']:
            prob *= 2.0
        else:
            prob *= 0.3
        
        # Age adjustment
        if patient['age'] > 50 and disease_info['age_risk'] > 0:
            prob *= (1 + disease_info['age_risk'] * (patient['age'] - 50) * 0.1)
        elif patient['age'] < 30 and disease_info['age_risk'] < 0:
            prob *= (1 + abs(disease_info['age_risk']) * (30 - patient['age']) * 0.1)
        
        # Seasonal adjustment
        if visit['season'] == 'Winter' and disease_info.get('seasonal_factor', 1.0) > 1.0:
            prob *= disease_info['seasonal_factor']
        
        # Comorbidity adjustment
        if disease_info['comorbidities']:
            patient_conditions = self.medical_history_df[
                self.medical_history_df['patient_id'] == patient['patient_id']
            ]
            if not patient_conditions.empty:
                for comorbidity in disease_info['comorbidities']:
                    if comorbidity in patient_conditions['diagnosis_name'].values:
                        prob *= 1.5
        
        # Pain score correlation
        if 'pain' in disease_name.lower() and visit['pain_score'] < 4:
            prob *= 0.5
        
        # Facility type adjustment
        if disease_info['acuity'] == 'High' and visit['facility_type'] == 'OPD':
            prob *= 0.3
        elif disease_info['acuity'] == 'Low' and visit['facility_type'] == 'ER':
            prob *= 0.5
        
        return min(prob, 0.95)
    
    def assign_disease(self, visit, patient):
        """Assign a disease to a visit"""
        eligible_diseases = []
        disease_probs = []
        
        for disease_name, disease_info in self.diseases.items():
            prob = self.calculate_disease_probability(visit, patient, disease_name, disease_info)
            
            # Only consider if probability is high enough
            if prob > 0.1:
                eligible_diseases.append(disease_name)
                disease_probs.append(prob)
        
        if not eligible_diseases:
            # Default to a common disease based on suspected system
            system_defaults = {
                'Cardiovascular': 'Acute Coronary Syndrome',
                'Respiratory': 'Pneumonia',
                'Neurological': 'Migraine',
                'Gastrointestinal': 'Gastroenteritis',
                'Musculoskeletal': 'Trauma',
                'Mental Health': 'Anxiety Attack',
                'Endocrine': 'Hypoglycemia',
                'Infectious': 'Urinary Tract Infection',
                'Trauma': 'Trauma',
                'General': 'Dehydration'
            }
            disease_name = system_defaults.get(visit['suspected_system'], 'Dehydration')
            disease_info = self.diseases[disease_name]
        else:
            # Normalize probabilities
            disease_probs = np.array(disease_probs)
            disease_probs = disease_probs / disease_probs.sum()
            disease_name = np.random.choice(eligible_diseases, p=disease_probs)
            disease_info = self.diseases[disease_name]
        
        # Determine severity
        severity = np.random.choice(
            disease_info['severity_levels'],
            p=disease_info['severity_probs']
        )
        
        # Adjust severity based on patient factors
        if patient['age'] > 75:
            # Older patients more likely to have severe disease
            if severity == disease_info['severity_levels'][0] and np.random.random() < 0.3:
                severity = disease_info['severity_levels'][1]
        
        # Calculate confidence score (0-1)
        confidence = np.random.uniform(0.7, 1.0)
        if disease_info['suspected_system'] != visit['suspected_system']:
            confidence *= 0.8
        
        # Determine if this is a new diagnosis or known condition
        patient_conditions = self.medical_history_df[
            self.medical_history_df['patient_id'] == patient['patient_id']
        ]
        
        if disease_name in patient_conditions['diagnosis_name'].values:
            new_diagnosis_flag = 'No'
            # Get existing severity from medical history
            existing = patient_conditions[
                patient_conditions['diagnosis_name'] == disease_name
            ].iloc[0]
            known_severity = existing['severity_level']
        else:
            new_diagnosis_flag = 'Yes'
            known_severity = 'NA'
        
        return {
            'visit_id': visit['visit_id'],
            'patient_id': visit['patient_id'],
            'disease_code': disease_info['code'],
            'disease_name': disease_name,
            'disease_category': disease_info['category'],
            'severity': severity,
            'acuity': disease_info['acuity'],
            'confidence_score': round(confidence, 2),
            'new_diagnosis_flag': new_diagnosis_flag,
            'known_severity': known_severity,
            'typical_presentation_flag': np.random.choice(['Yes', 'No'], p=[0.7, 0.3])
        }
    
    def generate_disease_assignments(self):
        """Generate disease assignments for all visits"""
        print(f"Generating disease assignments for {len(self.visits_df)} visits...")
        
        total_visits = len(self.visits_df)
        
        for idx, (_, visit) in enumerate(self.visits_df.iterrows()):
            if idx % 5000 == 0 and idx > 0:
                print(f"Processed {idx}/{total_visits} visits...")
            
            # Get patient data
            patient = self.patient_df[
                self.patient_df['patient_id'] == visit['patient_id']
            ].iloc[0]
            
            # Assign disease
            disease_assignment = self.assign_disease(visit, patient)
            self.disease_assignments.append(disease_assignment)
        
        return pd.DataFrame(self.disease_assignments)
    
    def validate_disease_assignments(self, df):
        """Validate the generated disease assignments"""
        print("\n" + "="*50)
        print("DISEASE ASSIGNMENT DATASET VALIDATION")
        print("="*50)
        
        # Check 1: Basic statistics
        print(f"\n1. Dataset Overview:")
        print(f"   Total assignments: {len(df):,}")
        print(f"   Unique diseases: {df['disease_name'].nunique():,}")
        print(f"   Unique visits: {df['visit_id'].nunique():,}")
        
        # Check 2: Disease distribution
        print(f"\n2. Top 15 Most Common Diseases:")
        disease_counts = df['disease_name'].value_counts()
        for disease, count in disease_counts.head(15).items():
            pct = (count / len(df)) * 100
            print(f"   {disease}: {count:,} ({pct:.1f}%)")
        
        # Check 3: Disease category distribution
        print(f"\n3. Disease Category Distribution:")
        category_dist = df['disease_category'].value_counts(normalize=True)
        for category, pct in category_dist.items():
            print(f"   {category}: {pct*100:.1f}%")
        
        # Check 4: Acuity distribution
        print(f"\n4. Acuity Distribution:")
        acuity_dist = df['acuity'].value_counts(normalize=True)
        for acuity, pct in acuity_dist.items():
            print(f"   {acuity}: {pct*100:.1f}%")
        
        # Check 5: Severity distribution by disease category
        print(f"\n5. Severity Distribution by Category:")
        for category in df['disease_category'].value_counts().head(5).index:
            category_data = df[df['disease_category'] == category]
            severity_dist = category_data['severity'].value_counts(normalize=True)
            print(f"\n   {category}:")
            for severity, pct in severity_dist.head(3).items():
                print(f"      {severity}: {pct*100:.1f}%")
        
        # Check 6: New diagnosis vs known condition
        print(f"\n6. Diagnosis Status:")
        new_dx_pct = (df['new_diagnosis_flag'] == 'Yes').mean() * 100
        print(f"   New Diagnosis: {new_dx_pct:.1f}%")
        print(f"   Known Condition: {100-new_dx_pct:.1f}%")
        
        # Check 7: Confidence score distribution
        print(f"\n7. Confidence Score Distribution:")
        print(f"   Mean: {df['confidence_score'].mean():.2f}")
        print(f"   Median: {df['confidence_score'].median():.2f}")
        print(f"   Min: {df['confidence_score'].min():.2f}")
        print(f"   Max: {df['confidence_score'].max():.2f}")
        
        # Check 8: Typical presentation
        print(f"\n8. Typical Presentation:")
        typical_pct = (df['typical_presentation_flag'] == 'Yes').mean() * 100
        print(f"   Typical: {typical_pct:.1f}%")
        print(f"   Atypical: {100-typical_pct:.1f}%")
        
        # Check 9: Cross-reference with visits
        print(f"\n9. Visit Coverage:")
        visits_with_disease = df['visit_id'].nunique()
        total_visits = len(self.visits_df)
        print(f"   Visits with disease assigned: {visits_with_disease}/{total_visits} (100%)")
        
        # Check 10: Missing values
        print(f"\n10. Missing Values:")
        missing = df.isnull().sum()
        if missing.sum() == 0:
            print("    No missing values")
        else:
            print(missing[missing > 0])
        
        return df

def load_data_files():
    """Load all required data files"""
    data_files = {}
    
    # Try to load patient data
    patient_files = ['patient_population_10000.csv', 'patient_population.csv']
    for file in patient_files:
        try:
            data_files['patient'] = pd.read_csv(file)
            print(f"✅ Loaded patient data from {file}")
            break
        except FileNotFoundError:
            continue
    
    # Try to load medical history
    medical_files = ['medical_history.csv']
    for file in medical_files:
        try:
            data_files['medical'] = pd.read_csv(file)
            print(f"✅ Loaded medical history from {file}")
            break
        except FileNotFoundError:
            continue
    
    # Try to load visits
    visit_files = ['hospital_visits.csv', 'hospital_visits_sample.csv']
    for file in visit_files:
        try:
            data_files['visits'] = pd.read_csv(file)
            print(f"✅ Loaded visit data from {file}")
            break
        except FileNotFoundError:
            continue
    
    # Check if all files were loaded
    required = ['patient', 'medical', 'visits']
    missing = [r for r in required if r not in data_files]
    
    if missing:
        print(f"\n❌ Missing required files: {missing}")
        print("\nPlease ensure you have generated all previous datasets:")
        print("1. Patient Population Dataset (Part 1)")
        print("2. Medical History Dataset (Part 2)")
        print("3. Visit/Encounter Dataset (Part 3)")
        
        # Allow manual input for missing files
        for m in missing:
            filepath = input(f"Enter path to {m} data CSV file: ").strip()
            data_files[m] = pd.read_csv(filepath)
            print(f"✅ Loaded {m} data from {filepath}")
    
    return data_files['patient'], data_files['medical'], data_files['visits']

# Generate and save the disease assignment dataset
if __name__ == "__main__":
    print("🏥 Generating Disease Assignment Dataset...")
    print("="*50)
    
    try:
        # Load required data
        patient_df, medical_history_df, visits_df = load_data_files()
        
        print(f"\n📊 Data Overview:")
        print(f"   Patients: {len(patient_df):,}")
        print(f"   Medical History Records: {len(medical_history_df):,}")
        print(f"   Visits: {len(visits_df):,}")
        
        # Initialize generator
        disease_generator = DiseaseAssignmentGenerator(patient_df, medical_history_df, visits_df)
        
        # Generate disease assignments
        print("\n🔄 Assigning diseases to visits...")
        disease_df = disease_generator.generate_disease_assignments()
        
        # Validate the generated data
        disease_df = disease_generator.validate_disease_assignments(disease_df)
        
        # Save to CSV
        output_file = 'disease_assignments.csv'
        disease_df.to_csv(output_file, index=False)
        print(f"\n✅ Disease assignment dataset saved to {output_file}")
        
        # Create summary statistics
        print("\n" + "="*50)
        print("DISEASE SUMMARY STATISTICS")
        print("="*50)
        
        # Disease prevalence by age group
        print("\n1. Disease Prevalence by Age Group:")
        # Merge with patient data for age
        merged = disease_df.merge(patient_df[['patient_id', 'age']], on='patient_id')
        merged['age_group'] = pd.cut(merged['age'], bins=[0, 18, 40, 60, 80, 100], 
                                     labels=['0-18', '19-40', '41-60', '61-80', '80+'])
        
        # Top diseases by age group
        top_diseases = disease_df['disease_name'].value_counts().head(5).index
        for disease in top_diseases:
            disease_data = merged[merged['disease_name'] == disease]
            age_dist = disease_data['age_group'].value_counts(normalize=True) * 100
            print(f"\n   {disease} age distribution:")
            for age_group in ['0-18', '19-40', '41-60', '61-80', '80+']:
                if age_group in age_dist.index:
                    print(f"      {age_group}: {age_dist[age_group]:.1f}%")
        
        # Acuity by facility type
        print("\n2. Acuity by Facility Type (% High Acuity):")
        acuity_by_facility = disease_df.groupby(
            disease_df['visit_id'].map(
                visits_df.set_index('visit_id')['facility_type']
            )
        )['acuity'].apply(lambda x: (x == 'High').mean() * 100)
        for facility, pct in acuity_by_facility.items():
            print(f"   {facility}: {pct:.1f}%")
        
        # Disease category by season
        print("\n3. Disease Category by Season:")
        # Add season from visits
        disease_df['season'] = disease_df['visit_id'].map(
            visits_df.set_index('visit_id')['season']
        )
        seasonal = pd.crosstab(disease_df['season'], disease_df['disease_category'], 
                              normalize='columns') * 100
        print(seasonal.round(1).head())
        
        # Display first few rows
        print("\n" + "="*50)
        print("FIRST 10 DISEASE ASSIGNMENT RECORDS")
        print("="*50)
        display_cols = ['visit_id', 'patient_id', 'disease_name', 'severity', 
                       'acuity', 'confidence_score', 'new_diagnosis_flag']
        print(disease_df[display_cols].head(10).to_string())
        
        # Save a sample
        sample_df = disease_df.sample(n=min(1000, len(disease_df)), random_state=42)
        sample_df.to_csv('disease_assignments_sample.csv', index=False)
        print(f"\n✅ Sample dataset saved to disease_assignments_sample.csv")
        
        # Remove temporary column
        if 'season' in disease_df.columns:
            disease_df = disease_df.drop('season', axis=1)
            # Save again without temporary column
            disease_df.to_csv(output_file, index=False)
        
    except FileNotFoundError as e:
        print(f"\n❌ Error: {e}")
        print("\nPlease make sure you have generated all previous datasets:")
        print("1. Patient Population Dataset (Part 1)")
        print("2. Medical History Dataset (Part 2)")
        print("3. Visit/Encounter Dataset (Part 3)")
    except Exception as e:
        print(f"\n❌ An error occurred: {e}")
        import traceback
        traceback.print_exc()