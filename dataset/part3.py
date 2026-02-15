import pandas as pd
import numpy as np
from datetime import datetime, timedelta
import random

# Set random seed for reproducibility
np.random.seed(42)
random.seed(42)

class VisitEncounterGenerator:
    def __init__(self, patient_df, medical_history_df):
        self.patient_df = patient_df
        self.medical_history_df = medical_history_df
        self.visits = []
        
        # Define chief complaints by body system
        self.chief_complaints = {
            'Cardiovascular': [
                'Chest pain', 'Palpitations', 'Shortness of breath', 'Leg swelling', 
                'High blood pressure', 'Fainting', 'Chest discomfort'
            ],
            'Respiratory': [
                'Cough', 'Difficulty breathing', 'Wheezing', 'Sore throat', 
                'Fever and cough', 'Chest congestion', 'Shortness of breath'
            ],
            'Neurological': [
                'Headache', 'Dizziness', 'Numbness', 'Weakness', 'Seizure',
                'Memory problems', 'Tremor', 'Difficulty speaking'
            ],
            'Gastrointestinal': [
                'Abdominal pain', 'Nausea', 'Vomiting', 'Diarrhea', 
                'Constipation', 'Heartburn', 'Blood in stool'
            ],
            'Musculoskeletal': [
                'Back pain', 'Joint pain', 'Fall', 'Injury', 'Muscle pain',
                'Neck pain', 'Shoulder pain', 'Knee pain'
            ],
            'Mental Health': [
                'Anxiety', 'Depression', 'Panic attack', 'Suicidal thoughts',
                'Hallucinations', 'Agitation', 'Sleep problems'
            ],
            'Endocrine': [
                'Fatigue', 'Weight loss', 'Weight gain', 'Excessive thirst',
                'Frequent urination', 'Heat intolerance'
            ],
            'Infectious': [
                'Fever', 'Rash', 'Flu-like symptoms', 'COVID symptoms',
                'Infection', 'Chills', 'Night sweats'
            ],
            'Trauma': [
                'Motor vehicle accident', 'Fall', 'Laceration', 'Fracture',
                'Head injury', 'Burn', 'Sports injury'
            ],
            'General': [
                'Check-up', 'Medication refill', 'Follow-up visit',
                'Routine examination', 'Vaccination', 'Lab results review'
            ]
        }
        
        # Symptom lists by body system
        self.symptoms = {
            'Cardiovascular': ['chest pressure', 'palpitations', 'SOB', 'edema', 'dizziness'],
            'Respiratory': ['cough', 'wheezing', 'dyspnea', 'sputum', 'fever'],
            'Neurological': ['headache', 'numbness', 'weakness', 'tremor', 'confusion'],
            'Gastrointestinal': ['nausea', 'vomiting', 'diarrhea', 'pain', 'bloating'],
            'Musculoskeletal': ['pain', 'swelling', 'stiffness', 'tenderness', 'limited ROM'],
            'Mental Health': ['anxiety', 'sadness', 'panic', 'insomnia', 'fatigue'],
            'Endocrine': ['fatigue', 'thirst', 'polyuria', 'weight change', 'heat intolerance'],
            'Infectious': ['fever', 'chills', 'malaise', 'sweats', 'body aches'],
            'Trauma': ['pain', 'swelling', 'bleeding', 'deformity', 'bruising'],
            'General': ['asymptomatic', 'routine', 'screening', 'follow-up', 'check-up']
        }
        
        # Seasonal disease patterns
        self.seasonal_patterns = {
            'Winter': {
                'Respiratory': 1.5,
                'Cardiovascular': 1.2,
                'Infectious': 1.3
            },
            'Spring': {
                'Respiratory': 1.2,
                'Mental Health': 1.1
            },
            'Summer': {
                'Trauma': 1.3,
                'Infectious': 1.1,
                'Gastrointestinal': 1.2
            },
            'Fall': {
                'Respiratory': 1.2,
                'Infectious': 1.2
            }
        }
        
    def determine_facility_type(self, age, chronic_burden, suspected_system, arrival_mode, pain_score):
        """Determine appropriate facility type based on acuity"""
        # Base probabilities
        if arrival_mode == 'Ambulance':
            # Ambulance arrivals more likely to go to ER
            return np.random.choice(['ER', 'UrgentCare', 'OPD'], p=[0.8, 0.15, 0.05])
        
        # Pain score influence
        if pain_score >= 7:
            return np.random.choice(['ER', 'UrgentCare', 'OPD'], p=[0.7, 0.25, 0.05])
        elif pain_score >= 4:
            return np.random.choice(['ER', 'UrgentCare', 'OPD'], p=[0.3, 0.5, 0.2])
        
        # System-based routing
        emergent_systems = ['Cardiovascular', 'Neurological', 'Trauma']
        if suspected_system in emergent_systems:
            return np.random.choice(['ER', 'UrgentCare', 'OPD'], p=[0.6, 0.3, 0.1])
        
        # Default
        return np.random.choice(['ER', 'UrgentCare', 'OPD'], p=[0.2, 0.3, 0.5])
    
    def generate_arrival_datetime(self, season=None):
        """Generate realistic arrival datetime"""
        # Start from recent date
        base_date = datetime(2024, 1, 1)
        
        # Add random days (up to 1 year)
        days_offset = np.random.randint(0, 365)
        visit_date = base_date + timedelta(days=days_offset)
        
        # Adjust for season if specified
        if season == 'Winter':
            visit_date = datetime(2024, 1, np.random.randint(1, 29))
        elif season == 'Spring':
            visit_date = datetime(2024, 4, np.random.randint(1, 31))
        elif season == 'Summer':
            visit_date = datetime(2024, 7, np.random.randint(1, 32))
        elif season == 'Fall':
            visit_date = datetime(2024, 10, np.random.randint(1, 32))
        
        # Generate time of day (24-hour format)
        # More visits during day, peaks in morning
        hour_probs = np.array([0.01, 0.01, 0.01, 0.01, 0.02, 0.03,  # 0-5
                               0.05, 0.07, 0.08, 0.07, 0.06, 0.05,   # 6-11
                               0.06, 0.05, 0.05, 0.04, 0.04, 0.05,   # 12-17
                               0.06, 0.05, 0.04, 0.03, 0.02, 0.02])   # 18-23
        
        # Normalize to ensure sum = 1 (fix floating point issues)
        hour_probs = hour_probs / hour_probs.sum()
        
        hour = np.random.choice(range(24), p=hour_probs)
        minute = np.random.randint(0, 60)
        
        visit_date = visit_date.replace(hour=hour, minute=minute)
        
        return visit_date
    
    def determine_season(self, date):
        """Determine season from date"""
        month = date.month
        if month in [12, 1, 2]:
            return 'Winter'
        elif month in [3, 4, 5]:
            return 'Spring'
        elif month in [6, 7, 8]:
            return 'Summer'
        else:
            return 'Fall'
    
    def generate_arrival_mode(self, age, suspected_system, pain_score, frailty_index):
        """Generate arrival mode based on acuity"""
        # Elderly and frail more likely to use ambulance
        if age > 75 or frailty_index > 0.7:
            ambulance_prob = 0.4
        elif pain_score >= 8:
            ambulance_prob = 0.6
        elif suspected_system in ['Cardiovascular', 'Neurological', 'Trauma']:
            ambulance_prob = 0.3
        else:
            ambulance_prob = 0.1
        
        if np.random.random() < ambulance_prob:
            return 'Ambulance'
        else:
            # Normalize probabilities for other modes
            return np.random.choice(['Private Car', 'Public Transport', 'Walk-in'], 
                                   p=[0.5, 0.3, 0.2])
    
    def select_chief_complaint(self, suspected_system, season):
        """Select chief complaint based on suspected system and season"""
        complaints = self.chief_complaints.get(suspected_system, self.chief_complaints['General'])
        
        # Apply seasonal adjustments
        if suspected_system in self.seasonal_patterns.get(season, {}):
            # Higher chance of respiratory in winter, etc.
            return np.random.choice(complaints)
        else:
            return np.random.choice(complaints)
    
    def generate_symptom_list(self, suspected_system, chief_complaint):
        """Generate list of symptoms based on chief complaint"""
        base_symptoms = self.symptoms.get(suspected_system, self.symptoms['General'])
        
        # Select 2-4 symptoms
        num_symptoms = np.random.randint(2, 5)
        selected = np.random.choice(base_symptoms, size=min(num_symptoms, len(base_symptoms)), 
                                   replace=False)
        
        # Add chief complaint as primary symptom
        symptom_list = [chief_complaint.lower()] + list(selected)
        return '; '.join(symptom_list[:5])  # Limit to 5 symptoms
    
    def generate_symptom_duration(self, suspected_system, chief_complaint):
        """Generate realistic symptom duration"""
        # Acute conditions: hours to days
        acute_systems = ['Cardiovascular', 'Trauma', 'Infectious']
        # Chronic conditions: weeks to months
        chronic_systems = ['Mental Health', 'Endocrine', 'General']
        
        if suspected_system in acute_systems:
            if 'trauma' in chief_complaint.lower() or 'accident' in chief_complaint.lower():
                return f"{np.random.randint(1, 6)} hours"
            else:
                return f"{np.random.randint(1, 8)} days"
        elif suspected_system in chronic_systems:
            return f"{np.random.randint(2, 52)} weeks"
        else:
            # Mixed
            if np.random.random() < 0.5:
                return f"{np.random.randint(1, 8)} days"
            else:
                return f"{np.random.randint(2, 12)} weeks"
    
    def generate_symptom_onset_pattern(self, suspected_system):
        """Generate onset pattern"""
        patterns = ['Sudden', 'Gradual', 'Intermittent', 'Progressive', 'Constant']
        
        if suspected_system in ['Cardiovascular', 'Trauma']:
            probs = [0.7, 0.1, 0.1, 0.05, 0.05]
        elif suspected_system in ['Mental Health', 'Endocrine']:
            probs = [0.1, 0.4, 0.2, 0.2, 0.1]
        else:
            probs = [0.3, 0.3, 0.2, 0.1, 0.1]
        
        # Normalize
        probs = np.array(probs) / sum(probs)
        return np.random.choice(patterns, p=probs)
    
    def generate_pain_score(self, suspected_system, chief_complaint):
        """Generate pain score (0-10)"""
        # High pain conditions
        high_pain = ['Trauma', 'Musculoskeletal']
        moderate_pain = ['Cardiovascular', 'Gastrointestinal']
        low_pain = ['General', 'Mental Health', 'Endocrine']
        
        if suspected_system in high_pain:
            return np.random.choice(range(6, 11))
        elif suspected_system in moderate_pain:
            return np.random.choice(range(3, 8))
        elif suspected_system in low_pain:
            return np.random.choice(range(0, 4))
        else:
            return np.random.choice(range(0, 8))
    
    def generate_communication_barrier(self, primary_language):
        """Generate communication barrier flag"""
        if primary_language != 'English':
            # Non-English speakers have higher chance of barrier
            return np.random.choice(['Yes', 'No'], p=[0.3, 0.7])
        else:
            return np.random.choice(['Yes', 'No'], p=[0.05, 0.95])
    
    def generate_intoxication_flag(self, alcohol_use, age):
        """Generate intoxication flag"""
        if alcohol_use == 'Heavy' and age > 18:
            return np.random.choice(['Yes', 'No'], p=[0.2, 0.8])
        else:
            return np.random.choice(['Yes', 'No'], p=[0.02, 0.98])
    
    def select_suspected_system(self, patient, season, medical_history):
        """Select suspected body system based on patient factors"""
        systems = list(self.chief_complaints.keys())
        
        # Adjust probabilities based on medical history
        system_probs = {system: 1.0 for system in systems}
        
        # Increase probability for systems matching patient's chronic conditions
        if medical_history is not None and not medical_history.empty:
            patient_conditions = medical_history[medical_history['patient_id'] == patient['patient_id']]
            for _, condition in patient_conditions.iterrows():
                category = condition['category']
                if category in system_probs:
                    system_probs[category] *= 1.5
        
        # Seasonal adjustments
        if season in self.seasonal_patterns:
            for system, factor in self.seasonal_patterns[season].items():
                if system in system_probs:
                    system_probs[system] *= factor
        
        # Age adjustments
        if patient['age'] > 60:
            system_probs['Cardiovascular'] *= 1.4
            system_probs['Neurological'] *= 1.3
        elif patient['age'] < 18:
            system_probs['Respiratory'] *= 1.3
            system_probs['Infectious'] *= 1.2
        
        # Normalize probabilities
        prob_values = np.array(list(system_probs.values()))
        prob_values = prob_values / prob_values.sum()
        
        return np.random.choice(systems, p=prob_values)
    
    def determine_shift(self, arrival_datetime):
        """Determine shift based on arrival time"""
        hour = arrival_datetime.hour
        if 7 <= hour < 15:
            return 'Morning'
        elif 15 <= hour < 23:
            return 'Evening'
        else:
            return 'Night'
    
    def calculate_repeat_visit_flag(self, patient_id, existing_visits_count):
        """Determine if this is a repeat visit"""
        # Higher chronic disease burden = more repeat visits
        patient = self.patient_df[self.patient_df['patient_id'] == patient_id].iloc[0]
        
        if patient['chronic_disease_burden_score'] > 5:
            repeat_prob = 0.6
        elif patient['chronic_disease_burden_score'] > 3:
            repeat_prob = 0.4
        else:
            repeat_prob = 0.2
            
        # Add some randomness
        return 'Yes' if np.random.random() < repeat_prob else 'No'
    
    def generate_visits(self, visits_per_patient_range=(1, 5)):
        """Generate visits for all patients"""
        print(f"Generating visits for {len(self.patient_df)} patients...")
        
        visit_id = 1
        total_patients = len(self.patient_df)
        
        for idx, (_, patient) in enumerate(self.patient_df.iterrows()):
            if idx % 1000 == 0 and idx > 0:
                print(f"Processed {idx}/{total_patients} patients, generated {visit_id-1} visits...")
            
            # Determine number of visits for this patient
            # More visits for older, sicker patients
            if patient['chronic_disease_burden_score'] > 5:
                num_visits = np.random.randint(visits_per_patient_range[0] + 2, 
                                              visits_per_patient_range[1] + 3)
            elif patient['chronic_disease_burden_score'] > 3:
                num_visits = np.random.randint(visits_per_patient_range[0] + 1, 
                                              visits_per_patient_range[1] + 2)
            else:
                num_visits = np.random.randint(visits_per_patient_range[0], 
                                              visits_per_patient_range[1] + 1)
            
            # Get patient's medical history
            patient_medical = self.medical_history_df[
                self.medical_history_df['patient_id'] == patient['patient_id']
            ]
            
            # Generate each visit
            for visit_num in range(num_visits):
                # Generate arrival datetime
                # Random season initially, will be overridden by actual date
                season_choice = np.random.choice(['Winter', 'Spring', 'Summer', 'Fall'])
                arrival_datetime = self.generate_arrival_datetime(season_choice)
                season_actual = self.determine_season(arrival_datetime)
                
                # Select suspected system
                suspected_system = self.select_suspected_system(patient, season_actual, 
                                                              self.medical_history_df)
                
                # Generate pain score
                chief_complaint = self.select_chief_complaint(suspected_system, season_actual)
                pain_score = self.generate_pain_score(suspected_system, chief_complaint)
                
                # Generate arrival mode
                arrival_mode = self.generate_arrival_mode(
                    patient['age'], suspected_system, pain_score, patient['frailty_index']
                )
                
                # Determine facility type
                facility_type = self.determine_facility_type(
                    patient['age'], patient['chronic_disease_burden_score'],
                    suspected_system, arrival_mode, pain_score
                )
                
                # Generate other fields
                symptom_list = self.generate_symptom_list(suspected_system, chief_complaint)
                symptom_duration = self.generate_symptom_duration(suspected_system, chief_complaint)
                symptom_onset_pattern = self.generate_symptom_onset_pattern(suspected_system)
                
                communication_barrier = self.generate_communication_barrier(patient['primary_language'])
                intoxication_flag = self.generate_intoxication_flag(patient['alcohol_use'], patient['age'])
                
                day_of_week = arrival_datetime.strftime('%A')
                shift = self.determine_shift(arrival_datetime)
                
                # Check if repeat visit (based on previous visits in this batch)
                repeat_visit_flag = 'Yes' if visit_num > 0 else 'No'
                
                # Create visit record
                visit = {
                    'visit_id': f'V{str(visit_id).zfill(8)}',
                    'patient_id': patient['patient_id'],
                    'facility_type': facility_type,
                    'arrival_datetime': arrival_datetime.strftime('%Y-%m-%d %H:%M'),
                    'arrival_mode': arrival_mode,
                    'chief_complaint': chief_complaint,
                    'symptom_list': symptom_list,
                    'symptom_duration': symptom_duration,
                    'symptom_onset_pattern': symptom_onset_pattern,
                    'pain_score': pain_score,
                    'communication_barrier_flag': communication_barrier,
                    'intoxication_flag': intoxication_flag,
                    'suspected_system': suspected_system,
                    'season': season_actual,
                    'day_of_week': day_of_week,
                    'shift': shift,
                    'repeat_visit_flag': repeat_visit_flag
                }
                
                self.visits.append(visit)
                visit_id += 1
        
        return pd.DataFrame(self.visits)
    
    def validate_visits(self, df):
        """Validate the generated visits"""
        print("\n" + "="*50)
        print("VISIT/ENCOUNTER DATASET VALIDATION")
        print("="*50)
        
        # Check 1: Basic statistics
        print(f"\n1. Dataset Overview:")
        print(f"   Total visits: {len(df):,}")
        print(f"   Unique patients: {df['patient_id'].nunique():,}")
        print(f"   Average visits per patient: {len(df)/df['patient_id'].nunique():.2f}")
        
        # Check 2: Facility type distribution
        print(f"\n2. Facility Type Distribution:")
        facility_dist = df['facility_type'].value_counts(normalize=True)
        for facility, pct in facility_dist.items():
            print(f"   {facility}: {pct*100:.1f}%")
        
        # Check 3: Arrival mode distribution
        print(f"\n3. Arrival Mode Distribution:")
        arrival_dist = df['arrival_mode'].value_counts(normalize=True)
        for mode, pct in arrival_dist.items():
            print(f"   {mode}: {pct*100:.1f}%")
        
        # Check 4: Suspected system distribution
        print(f"\n4. Suspected System Distribution:")
        system_dist = df['suspected_system'].value_counts(normalize=True)
        for system, pct in system_dist.items():
            print(f"   {system}: {pct*100:.1f}%")
        
        # Check 5: Pain score distribution
        print(f"\n5. Pain Score Distribution:")
        pain_bins = [0, 3, 6, 8, 10]
        pain_labels = ['Mild (0-3)', 'Moderate (4-6)', 'Severe (7-8)', 'Very Severe (9-10)']
        df['pain_category'] = pd.cut(df['pain_score'], bins=pain_bins, labels=pain_labels, right=True)
        pain_dist = df['pain_category'].value_counts(normalize=True)
        for category, pct in pain_dist.items():
            print(f"   {category}: {pct*100:.1f}%")
        
        # Check 6: Temporal distributions
        print(f"\n6. Temporal Patterns:")
        print(f"   Day of week distribution:")
        day_order = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']
        day_dist = df['day_of_week'].value_counts()
        for day in day_order:
            if day in day_dist:
                print(f"      {day}: {day_dist[day]/len(df)*100:.1f}%")
        
        print(f"\n   Shift distribution:")
        shift_dist = df['shift'].value_counts(normalize=True)
        for shift, pct in shift_dist.items():
            print(f"      {shift}: {pct*100:.1f}%")
        
        print(f"\n   Seasonal distribution:")
        season_dist = df['season'].value_counts(normalize=True)
        for season, pct in season_dist.items():
            print(f"      {season}: {pct*100:.1f}%")
        
        # Check 7: Communication barrier
        print(f"\n7. Communication Barrier:")
        barrier_pct = (df['communication_barrier_flag'] == 'Yes').mean() * 100
        print(f"   Yes: {barrier_pct:.1f}%")
        
        # Check 8: Intoxication flag
        print(f"\n8. Intoxication Flag:")
        intox_pct = (df['intoxication_flag'] == 'Yes').mean() * 100
        print(f"   Yes: {intox_pct:.1f}%")
        
        # Check 9: Repeat visits
        print(f"\n9. Repeat Visits:")
        repeat_pct = (df['repeat_visit_flag'] == 'Yes').mean() * 100
        print(f"   Yes: {repeat_pct:.1f}%")
        
        # Check 10: Missing values
        print(f"\n10. Missing Values:")
        missing = df.isnull().sum()
        if missing.sum() == 0:
            print("    No missing values")
        else:
            print(missing[missing > 0])
        
        # Remove temporary column
        df = df.drop('pain_category', axis=1)
        
        return df

def load_data_files():
    """Load patient and medical history data"""
    # Try to load patient data
    patient_files = ['patient_population_10000.csv', 'patient_population.csv', 
                     'patient_population_sample.csv']
    patient_df = None
    
    for file in patient_files:
        try:
            patient_df = pd.read_csv(file)
            print(f"✅ Loaded patient data from {file}")
            break
        except FileNotFoundError:
            continue
    
    if patient_df is None:
        filepath = input("Enter path to patient population CSV file: ").strip()
        patient_df = pd.read_csv(filepath)
        print(f"✅ Loaded patient data from {filepath}")
    
    # Try to load medical history data
    medical_files = ['medical_history.csv', 'medical_history_sample.csv']
    medical_df = None
    
    for file in medical_files:
        try:
            medical_df = pd.read_csv(file)
            print(f"✅ Loaded medical history from {file}")
            break
        except FileNotFoundError:
            continue
    
    if medical_df is None:
        filepath = input("Enter path to medical history CSV file: ").strip()
        medical_df = pd.read_csv(filepath)
        print(f"✅ Loaded medical history from {filepath}")
    
    return patient_df, medical_df

# Generate and save the visit/encounter dataset
if __name__ == "__main__":
    print("🏥 Generating Visit/Encounter Dataset...")
    print("="*50)
    
    try:
        # Load required data
        patient_df, medical_history_df = load_data_files()
        
        print(f"\n📊 Data Overview:")
        print(f"   Patients: {len(patient_df):,}")
        print(f"   Medical History Records: {len(medical_history_df):,}")
        
        # Initialize generator
        visit_generator = VisitEncounterGenerator(patient_df, medical_history_df)
        
        # Generate visits
        print("\n🔄 Generating patient visits...")
        visits_df = visit_generator.generate_visits(visits_per_patient_range=(1, 6))
        
        # Validate the generated data
        visits_df = visit_generator.validate_visits(visits_df)
        
        # Save to CSV
        output_file = 'hospital_visits.csv'
        visits_df.to_csv(output_file, index=False)
        print(f"\n✅ Visit dataset saved to {output_file}")
        
        # Create summary statistics
        print("\n" + "="*50)
        print("VISIT SUMMARY STATISTICS")
        print("="*50)
        
        # Visits by facility type and shift
        print("\n1. Visits by Facility Type and Shift:")
        pivot = pd.crosstab(visits_df['facility_type'], visits_df['shift'], 
                           normalize='index') * 100
        print(pivot.round(1))
        
        # Average pain score by facility type
        print("\n2. Average Pain Score by Facility Type:")
        pain_by_facility = visits_df.groupby('facility_type')['pain_score'].agg(['mean', 'min', 'max'])
        print(pain_by_facility.round(1))
        
        # Top chief complaints
        print("\n3. Top 10 Chief Complaints:")
        top_complaints = visits_df['chief_complaint'].value_counts().head(10)
        for complaint, count in top_complaints.items():
            print(f"   {complaint}: {count:,} visits")
        
        # Seasonal patterns
        print("\n4. Seasonal Patterns by Suspected System:")
        seasonal = pd.crosstab(visits_df['season'], visits_df['suspected_system'], 
                              normalize='columns') * 100
        print(seasonal.round(1).head())
        
        # Display first few rows
        print("\n" + "="*50)
        print("FIRST 10 VISIT RECORDS")
        print("="*50)
        display_cols = ['visit_id', 'patient_id', 'facility_type', 'arrival_datetime', 
                       'chief_complaint', 'pain_score', 'suspected_system']
        print(visits_df[display_cols].head(10).to_string())
        
        # Save a sample
        sample_df = visits_df.sample(n=min(1000, len(visits_df)), random_state=42)
        sample_df.to_csv('hospital_visits_sample.csv', index=False)
        print(f"\n✅ Sample dataset saved to hospital_visits_sample.csv")
        
    except FileNotFoundError as e:
        print(f"\n❌ Error: {e}")
        print("\nPlease make sure you have generated:")
        print("1. Patient Population Dataset (Part 1)")
        print("2. Medical History Dataset (Part 2)")
    except Exception as e:
        print(f"\n❌ An error occurred: {e}")
        import traceback
        traceback.print_exc()