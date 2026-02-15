import pandas as pd
import numpy as np
from datetime import datetime, timedelta
import random

# Set random seed for reproducibility
np.random.seed(42)
random.seed(42)

class PatientPopulationGenerator:
    def __init__(self, n_patients=100000):
        self.n_patients = n_patients
        self.patients = None
        
    def generate_age(self, n):
        """Generate realistic age distribution"""
        # Define age groups and their probabilities
        age_groups = [
            (0, 18, 0.20),   # 0-18 years: 20%
            (19, 40, 0.30),  # 19-40 years: 30%
            (41, 64, 0.25),  # 41-64 years: 25%
            (65, 80, 0.15),  # 65-80 years: 15%
            (81, 100, 0.10)  # 81+ years: 10%
        ]
        
        ages = []
        for _ in range(n):
            # Select age group based on probabilities
            group = np.random.choice(len(age_groups), p=[g[2] for g in age_groups])
            min_age, max_age, _ = age_groups[group]
            # Generate random age within the selected group
            age = np.random.randint(min_age, max_age + 1)
            ages.append(age)
        
        return np.array(ages)
    
    def generate_sex(self, n, ages):
        """Generate sex with slight female predominance in older ages"""
        sex = []
        for age in ages:
            if age >= 65:
                # More females in older population
                sex.append(np.random.choice(['M', 'F'], p=[0.45, 0.55]))
            else:
                sex.append(np.random.choice(['M', 'F'], p=[0.5, 0.5]))
        return np.array(sex)
    
    def calculate_bmi(self, age, sex, socioeconomic_status):
        """Calculate BMI based on demographics"""
        # Base BMI distribution with realistic mean and std
        base_bmi = np.random.normal(26, 4)
        
        # Adjust for age
        if age > 50:
            base_bmi += 1.5
        elif age < 18:
            base_bmi -= 2
            
        # Adjust for SES (lower SES tends to have higher BMI)
        ses_adjust = {'Low': 1.5, 'Middle': 0, 'High': -1.0}
        base_bmi += ses_adjust[socioeconomic_status]
        
        # Add some randomness and ensure realistic bounds
        bmi = max(15, min(45, base_bmi + np.random.normal(0, 1)))
        
        return round(bmi, 1)
    
    def calculate_chronic_disease_burden(self, age, bmi, smoking_status, alcohol_use):
        """Calculate chronic disease burden score (0-10)"""
        base_burden = 0
        
        # Age contribution
        if age > 60:
            base_burden += 3
        elif age > 45:
            base_burden += 2
        elif age > 30:
            base_burden += 1
            
        # BMI contribution
        if bmi > 30:
            base_burden += 2
        elif bmi > 25:
            base_burden += 1
        elif bmi < 18.5:
            base_burden += 1
            
        # Smoking contribution
        if smoking_status == 'Current':
            base_burden += 2
        elif smoking_status == 'Former':
            base_burden += 1
            
        # Alcohol contribution
        if alcohol_use == 'Heavy':
            base_burden += 2
        elif alcohol_use == 'Moderate':
            base_burden += 0.5
            
        # Add randomness and cap
        burden = min(10, base_burden + np.random.normal(0, 0.5))
        return round(max(0, burden), 1)
    
    def calculate_frailty_index(self, age, chronic_burden):
        """Calculate frailty index (0-1)"""
        base_frailty = 0
        
        if age > 80:
            base_frailty += 0.4
        elif age > 70:
            base_frailty += 0.3
        elif age > 60:
            base_frailty += 0.2
        elif age > 50:
            base_frailty += 0.1
            
        # Chronic burden contribution
        base_frailty += chronic_burden / 20
        
        # Add randomness
        frailty = min(0.95, base_frailty + np.random.normal(0, 0.05))
        return round(max(0, frailty), 2)
    
    def generate_socioeconomic_status(self, age):
        """Generate SES with age-related patterns"""
        # Younger people more likely to be in lower SES
        if age < 30:
            probs = [0.4, 0.4, 0.2]  # Low, Middle, High
        elif age > 65:
            probs = [0.3, 0.5, 0.2]  # Slightly better for retired
        else:
            probs = [0.3, 0.5, 0.2]
            
        return np.random.choice(['Low', 'Middle', 'High'], p=probs)
    
    def generate_urban_rural(self, socioeconomic_status):
        """Generate urban/rural indicator based on SES"""
        # Higher SES more likely in urban areas
        ses_urban_probs = {
            'Low': [0.6, 0.4],  # Urban, Rural
            'Middle': [0.7, 0.3],
            'High': [0.8, 0.2]
        }
        probs = ses_urban_probs[socioeconomic_status]
        return np.random.choice(['Urban', 'Rural'], p=probs)
    
    def generate_education_level(self, age, socioeconomic_status):
        """Generate education level based on age and SES"""
        # Base education levels
        if age < 25:
            # Younger might still be in education
            edu_probs = {
                'Low': [0.3, 0.5, 0.2],
                'Middle': [0.2, 0.5, 0.3],
                'High': [0.1, 0.4, 0.5]
            }
        elif age > 70:
            # Older generation less likely to have higher education
            edu_probs = {
                'Low': [0.5, 0.4, 0.1],
                'Middle': [0.3, 0.5, 0.2],
                'High': [0.1, 0.5, 0.4]
            }
        else:
            edu_probs = {
                'Low': [0.4, 0.5, 0.1],
                'Middle': [0.2, 0.6, 0.2],
                'High': [0.05, 0.45, 0.5]
            }
        
        probs = edu_probs[socioeconomic_status]
        return np.random.choice(['Less than High School', 'High School', 'College+'], p=probs)
    
    def generate_occupation_category(self, age, sex, education_level):
        """Generate occupation category"""
        if age < 18:
            return 'Student'
        elif age > 65:
            return np.random.choice(['Retired', 'Part-time'], p=[0.8, 0.2])
        
        # Occupation based on education
        edu_occ_map = {
            'Less than High School': ['Unskilled', 'Skilled Labor', 'Service'],
            'High School': ['Skilled Labor', 'Service', 'Clerical'],
            'College+': ['Professional', 'Management', 'Technical']
        }
        
        # Add unemployment possibility
        if np.random.random() < 0.05:  # 5% unemployment rate
            return 'Unemployed'
        
        occ_options = edu_occ_map[education_level]
        return np.random.choice(occ_options)
    
    def generate_insurance_type(self, socioeconomic_status, age, occupation_category):
        """Generate insurance type"""
        if age >= 65:
            # Medicare eligible
            return np.random.choice(['Medicare', 'Medicare Advantage', 'Private'], 
                                   p=[0.5, 0.3, 0.2])
        elif socioeconomic_status == 'Low':
            return np.random.choice(['Medicaid', 'Uninsured', 'Marketplace'], 
                                   p=[0.6, 0.3, 0.1])
        elif socioeconomic_status == 'Middle':
            return np.random.choice(['Employer', 'Marketplace', 'Private'], 
                                   p=[0.6, 0.3, 0.1])
        else:  # High SES
            return np.random.choice(['Employer', 'Private'], p=[0.7, 0.3])
    
    def generate_smoking_status(self, age, socioeconomic_status):
        """Generate smoking status"""
        if age < 18:
            return 'Never'
        
        # Base probabilities by SES
        ses_smoking_probs = {
            'Low': [0.25, 0.25, 0.5],  # Current, Former, Never
            'Middle': [0.15, 0.25, 0.6],
            'High': [0.05, 0.20, 0.75]
        }
        
        # Age adjustment (older more likely to be former)
        probs = ses_smoking_probs[socioeconomic_status].copy()
        if age > 60:
            probs[0] *= 0.5  # Less current smokers
            probs[1] *= 1.5  # More former smokers
            # Renormalize
            total = sum(probs)
            probs = [p/total for p in probs]
            
        return np.random.choice(['Current', 'Former', 'Never'], p=probs)
    
    def generate_alcohol_use(self, age, socioeconomic_status):
        """Generate alcohol use"""
        if age < 21:
            return 'None'
        
        # SES patterns
        ses_alcohol_probs = {
            'Low': [0.3, 0.5, 0.2],  # None, Moderate, Heavy
            'Middle': [0.2, 0.6, 0.2],
            'High': [0.1, 0.7, 0.2]
        }
        
        # Age adjustment
        probs = ses_alcohol_probs[socioeconomic_status].copy()
        if age > 70:
            probs[0] *= 1.5  # More none
            probs[2] *= 0.3  # Less heavy
            # Renormalize
            total = sum(probs)
            probs = [p/total for p in probs]
            
        return np.random.choice(['None', 'Moderate', 'Heavy'], p=probs)
    
    def generate_pregnancy_status(self, age, sex):
        """Generate pregnancy status (only for reproductive age females)"""
        if sex != 'F':
            return 'NA'
        
        if 15 <= age <= 45:
            # ~5% pregnant at any given time
            return np.random.choice(['Pregnant', 'Not Pregnant'], p=[0.05, 0.95])
        else:
            return 'NA'
    
    def generate_primary_language(self):
        """Generate primary language"""
        languages = ['English', 'Spanish', 'Other']
        probs = [0.8, 0.15, 0.05]
        return np.random.choice(languages, p=probs)
    
    def generate_access_to_primary_care(self, socioeconomic_status, urban_rural):
        """Generate access to primary care indicator"""
        # SES and urban/rural affect access
        if socioeconomic_status == 'High':
            base_access = 0.9
        elif socioeconomic_status == 'Middle':
            base_access = 0.7
        else:
            base_access = 0.5
            
        if urban_rural == 'Rural':
            base_access -= 0.2
            
        # Add randomness
        has_access = np.random.random() < base_access
        return 'Yes' if has_access else 'No'
    
    def generate_distance_to_hospital(self, urban_rural):
        """Generate distance to hospital in miles"""
        if urban_rural == 'Urban':
            # Mostly close to hospital
            return round(np.random.exponential(5), 1)
        else:
            # Rural: further distances
            return round(np.random.exponential(20), 1)
    
    def generate(self):
        """Generate the complete patient population dataset"""
        print(f"Generating {self.n_patients} patient records...")
        
        # Generate patient IDs
        patient_ids = [f"P{str(i).zfill(7)}" for i in range(1, self.n_patients + 1)]
        
        # Generate core demographics
        print("Generating age and sex...")
        ages = self.generate_age(self.n_patients)
        sexes = self.generate_sex(self.n_patients, ages)
        
        # Initialize dataframe
        df = pd.DataFrame({
            'patient_id': patient_ids,
            'age': ages,
            'sex': sexes
        })
        
        # Generate other fields progressively
        print("Generating socioeconomic factors...")
        df['socioeconomic_status'] = df['age'].apply(self.generate_socioeconomic_status)
        
        df['urban_rural_indicator'] = df['socioeconomic_status'].apply(self.generate_urban_rural)
        
        df['education_level'] = df.apply(
            lambda row: self.generate_education_level(row['age'], row['socioeconomic_status']), 
            axis=1
        )
        
        df['occupation_category'] = df.apply(
            lambda row: self.generate_occupation_category(
                row['age'], row['sex'], row['education_level']
            ), 
            axis=1
        )
        
        df['insurance_type'] = df.apply(
            lambda row: self.generate_insurance_type(
                row['socioeconomic_status'], row['age'], row['occupation_category']
            ), 
            axis=1
        )
        
        print("Generating health behaviors...")
        df['smoking_status'] = df.apply(
            lambda row: self.generate_smoking_status(row['age'], row['socioeconomic_status']), 
            axis=1
        )
        
        df['alcohol_use'] = df.apply(
            lambda row: self.generate_alcohol_use(row['age'], row['socioeconomic_status']), 
            axis=1
        )
        
        # Calculate BMI (needs SES which we have now)
        print("Calculating BMI...")
        df['BMI'] = df.apply(
            lambda row: self.calculate_bmi(row['age'], row['sex'], row['socioeconomic_status']), 
            axis=1
        )
        
        print("Calculating health scores...")
        # Calculate chronic disease burden
        df['chronic_disease_burden_score'] = df.apply(
            lambda row: self.calculate_chronic_disease_burden(
                row['age'], row['BMI'], row['smoking_status'], row['alcohol_use']
            ), 
            axis=1
        )
        
        # Calculate frailty index
        df['frailty_index'] = df.apply(
            lambda row: self.calculate_frailty_index(row['age'], row['chronic_disease_burden_score']), 
            axis=1
        )
        
        print("Generating additional demographics...")
        df['pregnancy_status'] = df.apply(
            lambda row: self.generate_pregnancy_status(row['age'], row['sex']), 
            axis=1
        )
        
        df['primary_language'] = [self.generate_primary_language() for _ in range(self.n_patients)]
        
        df['access_to_primary_care'] = df.apply(
            lambda row: self.generate_access_to_primary_care(
                row['socioeconomic_status'], row['urban_rural_indicator']
            ), 
            axis=1
        )
        
        df['distance_to_hospital'] = df['urban_rural_indicator'].apply(self.generate_distance_to_hospital)
        
        return df
    
    def validate_dataset(self, df):
        """Perform basic validation checks"""
        print("\n" + "="*50)
        print("VALIDATION CHECKS")
        print("="*50)
        
        # Check 1: Age distribution
        print("\n1. Age Distribution:")
        print(df['age'].describe())
        print(f"\nAge groups:")
        print(pd.cut(df['age'], bins=[0, 18, 40, 64, 80, 100]).value_counts().sort_index())
        
        # Check 2: Pregnancy consistency
        pregnant_check = df[df['pregnancy_status'] == 'Pregnant']
        invalid_pregnant = pregnant_check[
            (pregnant_check['sex'] != 'F') | 
            (pregnant_check['age'] < 15) | 
            (pregnant_check['age'] > 45)
        ]
        print(f"\n2. Pregnancy consistency: {len(invalid_pregnant)} invalid pregnancy records")
        print(f"   Total pregnant: {len(pregnant_check)}")
        
        # Check 3: Frailty correlation with age
        old_patients = df[df['age'] > 70]
        young_patients = df[df['age'] < 40]
        print(f"\n3. Frailty comparison:")
        print(f"   Elderly (age>70): mean={old_patients['frailty_index'].mean():.3f}")
        print(f"   Young (age<40): mean={young_patients['frailty_index'].mean():.3f}")
        
        # Check 4: Chronic disease burden by age
        age_bins = [0, 30, 50, 70, 100]
        age_labels = ['0-30', '31-50', '51-70', '71+']
        df['age_group'] = pd.cut(df['age'], bins=age_bins, labels=age_labels)
        burden_by_age = df.groupby('age_group')['chronic_disease_burden_score'].mean()
        print("\n4. Chronic disease burden by age:")
        print(burden_by_age)
        
        # Check 5: Smoking rates by SES
        smoking_by_ses = df.groupby('socioeconomic_status')['smoking_status'].apply(
            lambda x: (x == 'Current').mean()
        )
        print("\n5. Current smoking rates by SES:")
        print(smoking_by_ses)
        
        # Check 6: BMI distribution
        print("\n6. BMI Statistics:")
        print(df['BMI'].describe())
        
        # Check 7: Missing values
        print(f"\n7. Missing values:\n{df.isnull().sum()}")
        
        # Check 8: Basic demographics
        print("\n8. Demographics Summary:")
        print(f"Total patients: {len(df):,}")
        print(f"Sex distribution: \n{df['sex'].value_counts(normalize=True)}")
        print(f"SES distribution: \n{df['socioeconomic_status'].value_counts(normalize=True)}")
        print(f"Urban/Rural distribution: \n{df['urban_rural_indicator'].value_counts(normalize=True)}")

# Generate the dataset
if __name__ == "__main__":
    # You can change this number to generate more or fewer patients
    # Start with a smaller number for testing, then increase for production
    N_PATIENTS = 10000  # Starting with 10,000 for faster testing
    
    print(f"🏥 Generating Patient Population Dataset with {N_PATIENTS:,} patients...")
    print("="*50)
    
    # Initialize generator
    generator = PatientPopulationGenerator(n_patients=N_PATIENTS)
    
    # Generate dataset
    patient_df = generator.generate()
    
    # Validate
    generator.validate_dataset(patient_df)
    
    # Save to CSV
    output_file = f'patient_population_{N_PATIENTS}.csv'
    patient_df.to_csv(output_file, index=False)
    print(f"\n✅ Full dataset saved to {output_file}")
    
    # Create a sample for quick viewing
    sample_df = patient_df.sample(n=min(1000, N_PATIENTS), random_state=42)
    sample_df.to_csv('patient_population_sample.csv', index=False)
    print(f"✅ Sample dataset saved to patient_population_sample.csv")
    
    # Display first few rows
    print("\n" + "="*50)
    print("FIRST 10 RECORDS (Sample)")
    print("="*50)
    print(patient_df.head(10).to_string())
    
    # Remove temporary age_group column used for validation
    if 'age_group' in patient_df.columns:
        patient_df = patient_df.drop('age_group', axis=1)
        # Save again without the temporary column
        patient_df.to_csv(output_file, index=False)