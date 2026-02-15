import pandas as pd
import numpy as np
from datetime import datetime, timedelta
import random
import os

# Set random seed for reproducibility
np.random.seed(42)
random.seed(42)

class MedicalHistoryGenerator:
    def __init__(self, patient_df):
        self.patient_df = patient_df
        self.medical_history = []
        
        # Define conditions with their properties
        self.conditions = {
            'Hypertension': {
                'code': 'I10',
                'category': 'Cardiovascular',
                'base_prob': 0.25,
                'age_factor': 0.015,  # Increase per year over 40
                'risk_factors': ['High BMI', 'Smoking', 'Stress'],
                'chronic': True,
                'severity_levels': ['Mild', 'Moderate', 'Severe'],
                'severity_probs': [0.4, 0.4, 0.2]
            },
            'Diabetes Type 2': {
                'code': 'E11',
                'category': 'Endocrine',
                'base_prob': 0.15,
                'age_factor': 0.01,
                'risk_factors': ['High BMI', 'Family history', 'Sedentary'],
                'chronic': True,
                'severity_levels': ['Controlled', 'Uncontrolled', 'Complicated'],
                'severity_probs': [0.5, 0.3, 0.2]
            },
            'Coronary Artery Disease': {
                'code': 'I25',
                'category': 'Cardiovascular',
                'base_prob': 0.12,
                'age_factor': 0.02,
                'risk_factors': ['Smoking', 'Hypertension', 'Diabetes'],
                'chronic': True,
                'severity_levels': ['Stable', 'Unstable', 'Post-MI'],
                'severity_probs': [0.6, 0.25, 0.15]
            },
            'COPD': {
                'code': 'J44',
                'category': 'Respiratory',
                'base_prob': 0.08,
                'age_factor': 0.008,
                'risk_factors': ['Smoking', 'Occupational exposure'],
                'chronic': True,
                'severity_levels': ['Mild', 'Moderate', 'Severe'],
                'severity_probs': [0.4, 0.4, 0.2]
            },
            'Asthma': {
                'code': 'J45',
                'category': 'Respiratory',
                'base_prob': 0.10,
                'age_factor': -0.002,  # Decreases with age
                'risk_factors': ['Allergies', 'Family history', 'Urban living'],
                'chronic': True,
                'severity_levels': ['Intermittent', 'Persistent-mild', 'Persistent-severe'],
                'severity_probs': [0.5, 0.3, 0.2]
            },
            'Chronic Kidney Disease': {
                'code': 'N18',
                'category': 'Renal',
                'base_prob': 0.07,
                'age_factor': 0.01,
                'risk_factors': ['Diabetes', 'Hypertension', 'Age'],
                'chronic': True,
                'severity_levels': ['Stage 1-2', 'Stage 3', 'Stage 4-5'],
                'severity_probs': [0.5, 0.35, 0.15]
            },
            'Osteoarthritis': {
                'code': 'M15',
                'category': 'Musculoskeletal',
                'base_prob': 0.18,
                'age_factor': 0.02,
                'risk_factors': ['Age', 'Obesity', 'Joint injury', 'Occupation'],
                'chronic': True,
                'severity_levels': ['Mild', 'Moderate', 'Severe'],
                'severity_probs': [0.5, 0.35, 0.15]
            },
            'Depression': {
                'code': 'F32',
                'category': 'Mental Health',
                'base_prob': 0.12,
                'age_factor': -0.001,
                'risk_factors': ['Female', 'Low SES', 'Chronic illness'],
                'chronic': True,
                'severity_levels': ['Mild', 'Moderate', 'Severe'],
                'severity_probs': [0.5, 0.35, 0.15]
            },
            'Hypothyroidism': {
                'code': 'E03',
                'category': 'Endocrine',
                'base_prob': 0.08,
                'age_factor': 0.005,
                'risk_factors': ['Female', 'Family history', 'Autoimmune'],
                'chronic': True,
                'severity_levels': ['Subclinical', 'Overt', 'Complicated'],
                'severity_probs': [0.5, 0.4, 0.1]
            },
            'Heart Failure': {
                'code': 'I50',
                'category': 'Cardiovascular',
                'base_prob': 0.05,
                'age_factor': 0.015,
                'risk_factors': ['CAD', 'Hypertension', 'Diabetes', 'Age'],
                'chronic': True,
                'severity_levels': ['Mild (NYHA I-II)', 'Moderate (NYHA III)', 'Severe (NYHA IV)'],
                'severity_probs': [0.4, 0.4, 0.2]
            }
        }
        
    def calculate_condition_probability(self, patient, condition_name, condition_info):
        """Calculate probability of having a condition based on patient demographics"""
        prob = condition_info['base_prob']
        age = patient['age']
        
        # Age adjustment
        if condition_info['age_factor'] > 0:
            # Condition more common with age
            if age > 40:
                prob += condition_info['age_factor'] * (age - 40) * 0.1
        elif condition_info['age_factor'] < 0:
            # Condition less common with age (e.g., asthma)
            if age < 40:
                prob += abs(condition_info['age_factor']) * (40 - age) * 0.1
        
        # Condition-specific adjustments
        if condition_name == 'Hypertension':
            if patient['BMI'] > 30:
                prob *= 1.5
            if patient['smoking_status'] == 'Current':
                prob *= 1.3
                
        elif condition_name == 'Diabetes Type 2':
            if patient['BMI'] > 30:
                prob *= 2.0
            elif patient['BMI'] > 25:
                prob *= 1.3
                
        elif condition_name == 'COPD':
            if patient['smoking_status'] == 'Current':
                prob *= 2.5
            elif patient['smoking_status'] == 'Former':
                prob *= 1.5
                
        elif condition_name == 'Asthma':
            if patient['urban_rural_indicator'] == 'Urban':
                prob *= 1.2
                
        elif condition_name == 'Hypothyroidism':
            if patient['sex'] == 'F':
                prob *= 2.0
                
        elif condition_name == 'Depression':
            if patient['sex'] == 'F':
                prob *= 1.5
            if patient['socioeconomic_status'] == 'Low':
                prob *= 1.3
                
        elif condition_name == 'Osteoarthritis':
            if patient['BMI'] > 30:
                prob *= 1.8
            if patient['occupation_category'] in ['Skilled Labor', 'Unskilled']:
                prob *= 1.3
                
        elif condition_name == 'Coronary Artery Disease':
            if patient['smoking_status'] == 'Current':
                prob *= 1.8
            if patient['BMI'] > 30:
                prob *= 1.4
                
        # Cap probability at 0.95
        return min(prob, 0.95)
    
    def generate_onset_date(self, patient_age, condition_name, severity):
        """Generate realistic onset date based on condition and severity"""
        current_date = datetime.now()
        
        # Calculate years ago based on condition and severity
        if condition_name in ['Heart Failure', 'Osteoarthritis']:
            # Usually diagnosed later in life
            min_age_for_onset = 55
            if patient_age < min_age_for_onset:
                years_ago = 0
            else:
                years_ago = np.random.randint(0, max(1, patient_age - min_age_for_onset))
                
        elif condition_name in ['Asthma', 'Depression']:
            # Can be diagnosed at any age
            years_ago = np.random.randint(0, max(1, patient_age - 10))
            
        else:
            # Default
            years_ago = np.random.randint(0, max(1, patient_age - 15))
        
        # Severe cases tend to be older diagnoses
        if severity in ['Severe', 'Uncontrolled', 'Complicated', 'Stage 4-5']:
            years_ago = max(2, years_ago)
        
        # Calculate onset date
        onset_date = current_date - timedelta(days=years_ago * 365)
        return onset_date.strftime('%Y-%m-%d')
    
    def generate_control_status(self, condition_name, severity, socioeconomic_status):
        """Generate control status for chronic conditions"""
        if not self.conditions[condition_name].get('chronic', True):
            return 'NA'
        
        # Base probabilities
        control_probs = {
            'Well-controlled': 0.5,
            'Partially controlled': 0.3,
            'Poorly controlled': 0.2
        }
        
        # Adjust by severity
        if severity in ['Severe', 'Uncontrolled', 'Complicated']:
            control_probs = {
                'Well-controlled': 0.2,
                'Partially controlled': 0.3,
                'Poorly controlled': 0.5
            }
        
        # Adjust by SES (better control with higher SES)
        if socioeconomic_status == 'High':
            control_probs['Well-controlled'] *= 1.3
            control_probs['Poorly controlled'] *= 0.7
        elif socioeconomic_status == 'Low':
            control_probs['Well-controlled'] *= 0.7
            control_probs['Poorly controlled'] *= 1.3
        
        # Renormalize
        total = sum(control_probs.values())
        control_probs = {k: v/total for k, v in control_probs.items()}
        
        return np.random.choice(
            list(control_probs.keys()), 
            p=list(control_probs.values())
        )
    
    def generate_exacerbation_history(self, condition_name, severity, control_status):
        """Generate exacerbation history in last year"""
        if not self.conditions[condition_name].get('chronic', True):
            return 'NA'
        
        # Base probabilities
        if severity in ['Severe', 'Uncontrolled', 'Complicated'] or control_status == 'Poorly controlled':
            exacerbation_probs = {
                'None': 0.2,
                '1-2 episodes': 0.4,
                '3+ episodes': 0.4
            }
        elif severity in ['Moderate', 'Partially controlled']:
            exacerbation_probs = {
                'None': 0.4,
                '1-2 episodes': 0.4,
                '3+ episodes': 0.2
            }
        else:
            exacerbation_probs = {
                'None': 0.7,
                '1-2 episodes': 0.25,
                '3+ episodes': 0.05
            }
        
        return np.random.choice(
            list(exacerbation_probs.keys()), 
            p=list(exacerbation_probs.values())
        )
    
    def generate_medical_history(self, max_conditions_per_patient=8):
        """Generate medical history for all patients"""
        print(f"Generating medical history for {len(self.patient_df)} patients...")
        
        total_patients = len(self.patient_df)
        
        for idx, (_, patient) in enumerate(self.patient_df.iterrows()):
            if idx % 1000 == 0 and idx > 0:
                print(f"Processed {idx}/{total_patients} patients...")
            
            patient_conditions = []
            
            # Determine number of conditions for this patient based on chronic disease burden
            max_possible = min(max_conditions_per_patient, 
                             int(patient['chronic_disease_burden_score'] / 1.5) + 1)
            
            # Generate conditions
            for condition_name, condition_info in self.conditions.items():
                # Skip if patient already has max conditions
                if len(patient_conditions) >= max_possible:
                    break
                
                # Calculate probability
                prob = self.calculate_condition_probability(patient, condition_name, condition_info)
                
                # Determine if patient has this condition
                if np.random.random() < prob:
                    # Generate severity
                    severity = np.random.choice(
                        condition_info['severity_levels'],
                        p=condition_info['severity_probs']
                    )
                    
                    # Generate onset date
                    onset_date = self.generate_onset_date(patient['age'], condition_name, severity)
                    
                    # Generate control status
                    control_status = self.generate_control_status(
                        condition_name, severity, patient['socioeconomic_status']
                    )
                    
                    # Generate exacerbation history
                    exacerbation_history = self.generate_exacerbation_history(
                        condition_name, severity, control_status
                    )
                    
                    patient_conditions.append({
                        'patient_id': patient['patient_id'],
                        'diagnosis_code': condition_info['code'],
                        'diagnosis_name': condition_name,
                        'category': condition_info['category'],
                        'onset_date': onset_date,
                        'chronic_flag': 'Yes' if condition_info['chronic'] else 'No',
                        'severity_level': severity,
                        'control_status': control_status,
                        'exacerbation_history': exacerbation_history
                    })
            
            # Ensure elderly patients have at least some conditions
            if patient['age'] > 70 and len(patient_conditions) < 2:
                # Add common elderly conditions
                common_elderly = ['Hypertension', 'Osteoarthritis', 'Diabetes Type 2']
                for condition in common_elderly:
                    if condition not in [c['diagnosis_name'] for c in patient_conditions]:
                        if len(patient_conditions) < 2:
                            condition_info = self.conditions[condition]
                            severity = np.random.choice(condition_info['severity_levels'])
                            onset_date = self.generate_onset_date(patient['age'], condition, severity)
                            control_status = self.generate_control_status(
                                condition, severity, patient['socioeconomic_status']
                            )
                            exacerbation_history = self.generate_exacerbation_history(
                                condition, severity, control_status
                            )
                            
                            patient_conditions.append({
                                'patient_id': patient['patient_id'],
                                'diagnosis_code': condition_info['code'],
                                'diagnosis_name': condition,
                                'category': condition_info['category'],
                                'onset_date': onset_date,
                                'chronic_flag': 'Yes',
                                'severity_level': severity,
                                'control_status': control_status,
                                'exacerbation_history': exacerbation_history
                            })
            
            self.medical_history.extend(patient_conditions)
        
        return pd.DataFrame(self.medical_history)
    
    def validate_medical_history(self, df):
        """Validate the generated medical history"""
        print("\n" + "="*50)
        print("MEDICAL HISTORY VALIDATION")
        print("="*50)
        
        # Check 1: Basic statistics
        print(f"\n1. Dataset Overview:")
        print(f"   Total records: {len(df):,}")
        print(f"   Unique patients: {df['patient_id'].nunique():,}")
        print(f"   Average conditions per patient: {len(df)/df['patient_id'].nunique():.2f}")
        
        # Check 2: Condition distribution
        print(f"\n2. Top 10 Most Common Conditions:")
        condition_counts = df['diagnosis_name'].value_counts()
        for condition, count in condition_counts.head(10).items():
            pct = (count / df['patient_id'].nunique()) * 100
            print(f"   {condition}: {count:,} ({pct:.1f}% of patients)")
        
        # Check 3: Chronic vs Non-chronic
        print(f"\n3. Chronic Conditions:")
        chronic_pct = (df['chronic_flag'] == 'Yes').mean() * 100
        print(f"   Chronic: {chronic_pct:.1f}%")
        
        # Check 4: Severity distribution for top conditions
        print(f"\n4. Severity Distribution (Top 5 conditions):")
        for condition in condition_counts.head(5).index:
            condition_data = df[df['diagnosis_name'] == condition]
            severity_dist = condition_data['severity_level'].value_counts(normalize=True)
            print(f"\n   {condition}:")
            for severity, pct in severity_dist.items():
                print(f"      {severity}: {pct*100:.1f}%")
        
        # Check 5: Missing values
        print(f"\n5. Missing Values:")
        missing = df.isnull().sum()
        if missing.sum() == 0:
            print("   No missing values")
        else:
            print(missing[missing > 0])
        
        return df

def load_patient_data():
    """Load patient data from various possible filenames"""
    possible_filenames = [
        'patient_population_10000.csv',
        'patient_population.csv',
        'patient_population_sample.csv',
        'patient_data.csv'
    ]
    
    for filename in possible_filenames:
        if os.path.exists(filename):
            print(f"✅ Found patient data: {filename}")
            return pd.read_csv(filename)
    
    # If no file found, ask user for the filename
    print("\n❌ Could not find patient data file.")
    print("Please enter the path to your patient population CSV file:")
    filepath = input().strip()
    
    if os.path.exists(filepath):
        print(f"✅ Loading data from: {filepath}")
        return pd.read_csv(filepath)
    else:
        raise FileNotFoundError(f"Could not find file: {filepath}")

# Generate and save the medical history dataset
if __name__ == "__main__":
    print("🏥 Generating Medical History Dataset...")
    print("="*50)
    
    try:
        # Load the patient population dataset
        patient_df = load_patient_data()
        print(f"✅ Loaded {len(patient_df)} patients")
        
        # Display basic info about patient data
        print("\n📊 Patient Data Overview:")
        print(f"   Age range: {patient_df['age'].min()} - {patient_df['age'].max()} years")
        print(f"   Sex distribution: {patient_df['sex'].value_counts().to_dict()}")
        print(f"   SES distribution: {patient_df['socioeconomic_status'].value_counts().to_dict()}")
        
        # Initialize medical history generator
        history_generator = MedicalHistoryGenerator(patient_df)
        
        # Generate medical history
        print("\n🔄 Generating medical histories...")
        medical_history_df = history_generator.generate_medical_history(max_conditions_per_patient=8)
        
        # Validate the generated data
        medical_history_df = history_generator.validate_medical_history(medical_history_df)
        
        # Save to CSV
        output_file = 'medical_history.csv'
        medical_history_df.to_csv(output_file, index=False)
        print(f"\n✅ Medical history dataset saved to {output_file}")
        
        # Create condition summary
        print("\n" + "="*50)
        print("CONDITION PREVALENCE BY AGE GROUP")
        print("="*50)
        
        # Merge with patient data for age groups
        merged = medical_history_df.merge(patient_df[['patient_id', 'age']], on='patient_id')
        merged['age_group'] = pd.cut(merged['age'], bins=[0, 18, 40, 60, 80, 100], 
                                     labels=['0-18', '19-40', '41-60', '61-80', '80+'])
        
        # Show prevalence by age group for top conditions
        top_conditions = medical_history_df['diagnosis_name'].value_counts().head(5).index
        for condition in top_conditions:
            condition_data = merged[merged['diagnosis_name'] == condition]
            total_by_age = merged.groupby('age_group').size()
            condition_by_age = condition_data.groupby('age_group').size()
            prevalence_by_age = (condition_by_age / total_by_age * 100).fillna(0)
            
            print(f"\n{condition} prevalence by age:")
            for age_group in ['0-18', '19-40', '41-60', '61-80', '80+']:
                if age_group in prevalence_by_age.index:
                    print(f"   {age_group}: {prevalence_by_age[age_group]:.1f}%")
                else:
                    print(f"   {age_group}: 0.0%")
        
        # Display first few rows
        print("\n" + "="*50)
        print("FIRST 10 MEDICAL HISTORY RECORDS")
        print("="*50)
        print(medical_history_df.head(10).to_string())
        
        # Save a summary statistics file
        summary_stats = medical_history_df.groupby('diagnosis_name').agg({
            'patient_id': 'count',
            'severity_level': lambda x: x.mode()[0] if not x.mode().empty else 'Unknown',
            'chronic_flag': lambda x: (x == 'Yes').mean()
        }).rename(columns={'patient_id': 'count'}).sort_values('count', ascending=False)
        
        summary_stats['prevalence_percent'] = (summary_stats['count'] / len(patient_df)) * 100
        summary_stats.to_csv('medical_history_summary.csv')
        print(f"\n✅ Summary statistics saved to medical_history_summary.csv")
        
    except FileNotFoundError as e:
        print(f"\n❌ Error: {e}")
        print("\nPlease make sure you have run Part 1 first and have the patient population CSV file.")
        print("You can also specify the full path to your patient data file.")
    except Exception as e:
        print(f"\n❌ An error occurred: {e}")
        print("\nPlease check that your patient data file contains all required columns:")
        print("patient_id, age, sex, BMI, smoking_status, socioeconomic_status, ")
        print("urban_rural_indicator, occupation_category, chronic_disease_burden_score")