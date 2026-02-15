# import numpy as np
# import pandas as pd
# from datetime import datetime, timedelta
# import random

# np.random.seed(42)

# N = 50000  # Large realistic population

# def random_date(start_year=1930, end_year=2025):
#     start = datetime(start_year,1,1)
#     end = datetime(end_year,1,1)
#     return start + timedelta(days=random.randint(0,(end-start).days))

# # Balanced age generation
# age_groups = [(0,14),(15,30),(31,50),(51,70),(71,95)]
# ages = []

# for low,high in age_groups:
#     ages.extend(np.random.randint(low,high+1,N//5))

# ages = np.array(ages)
# np.random.shuffle(ages)

# dob = [datetime.now() - timedelta(days=int(age*365)) for age in ages]

# gender = np.random.choice(["Male","Female","Other"],N,p=[0.49,0.49,0.02])

# blood_groups = np.random.choice(
#     ["A+","B+","O+","AB+","A-","B-","O-","AB-"],
#     N,
#     p=[0.22,0.32,0.30,0.06,0.03,0.03,0.03,0.01]
# )

# ses = np.random.choice(["Low","Middle","High"],N,p=[0.4,0.45,0.15])

# urban = np.random.choice(["Urban","Rural"],N,p=[0.65,0.35])

# height = np.random.normal(165,10,N).clip(130,200)
# weight = np.random.normal(65,15,N).clip(35,150)
# bmi = weight / ((height/100)**2)

# def bmi_cat(x):
#     if x<18.5: return "Underweight"
#     if x<25: return "Normal"
#     if x<30: return "Overweight"
#     return "Obese"

# bmi_category = [bmi_cat(x) for x in bmi]

# def smoking(age):
#     if age<18:
#         return "Never"
#     return np.random.choice(["Never","Former","Current"],p=[0.6,0.2,0.2])

# smoking_status = [smoking(a) for a in ages]

# def alcohol(age):
#     if age<18:
#         return "None"
#     return np.random.choice(["None","Moderate","Heavy"],p=[0.6,0.3,0.1])

# alcohol_use = [alcohol(a) for a in ages]

# physical_activity = np.random.choice(
#     ["Low","Moderate","High"],
#     N,
#     p=[0.3,0.5,0.2]
# )

# def comorb(age, smoke, ses):
#     cond = []
#     if age>45 and np.random.rand()<0.25: cond.append("Hypertension")
#     if age>40 and np.random.rand()<0.2: cond.append("Diabetes")
#     if smoke=="Current" and np.random.rand()<0.15: cond.append("COPD")
#     if ses=="Low" and np.random.rand()<0.05: cond.append("TB_history")
#     if age>60 and np.random.rand()<0.1: cond.append("CKD")
#     if np.random.rand()<0.05: cond.append("Thyroid")
#     return cond if cond else ["None"]

# comorbidity_list = [comorb(a,s,ss) for a,s,ss in zip(ages,smoking_status,ses)]

# comorb_count = [len(c) if c!=["None"] else 0 for c in comorbidity_list]

# pregnancy = []
# trimester = []

# for a,g in zip(ages,gender):
#     if g=="Female" and 15<=a<=45 and np.random.rand()<0.05:
#         pregnancy.append(True)
#         trimester.append(np.random.choice(["T1","T2","T3"]))
#     else:
#         pregnancy.append(False)
#         trimester.append(None)

# frequent_visitor = np.random.choice([True,False],N,p=[0.15,0.85])

# cardio_risk = np.clip(
#     np.random.normal(0.3,0.15,N) + (ages/100),
#     0,1
# )

# frailty = np.where(ages>70,np.random.uniform(0.3,1,N),np.random.uniform(0,0.3,N))

# data = pd.DataFrame({
#     "patient_id":[f"P{i:06d}" for i in range(N)],
#     "age":ages,
#     "date_of_birth":dob,
#     "gender":gender,
#     "blood_group":blood_groups,
#     "socioeconomic_status":ses,
#     "urban_rural":urban,
#     "height_cm":height.round(1),
#     "weight_kg":weight.round(1),
#     "bmi":bmi.round(1),
#     "bmi_category":bmi_category,
#     "smoking_status":smoking_status,
#     "alcohol_use":alcohol_use,
#     "physical_activity":physical_activity,
#     "comorbidities":comorbidity_list,
#     "comorbidity_count":comorb_count,
#     "pregnant":pregnancy,
#     "trimester":trimester,
#     "frequent_visitor":frequent_visitor,
#     "cardio_risk_score":cardio_risk.round(2),
#     "frailty_score":frailty.round(2)
# })

# # Inject missingness
# for col in ["height_cm","weight_kg","physical_activity"]:
#     data.loc[data.sample(frac=0.03).index,col] = np.nan

# data["record_quality_score"] = np.random.uniform(0.7,1.0,N).round(2)

# data.to_csv("patient_demographics.csv",index=False)

# import numpy as np
# import pandas as pd
# from datetime import datetime, timedelta
# import random

# np.random.seed(42)

# N_VISITS = 80000
# patient_ids = [f"P{i:06d}" for i in range(50000)]

# def random_datetime():
#     start = datetime(2023,1,1)
#     end = datetime(2025,1,1)
#     return start + timedelta(seconds=random.randint(0,int((end-start).total_seconds())))

# visit_times = [random_datetime() for _ in range(N_VISITS)]

# seasons = []
# for t in visit_times:
#     if t.month in [6,7,8,9]:
#         seasons.append("Monsoon")
#     elif t.month in [12,1,2]:
#         seasons.append("Winter")
#     else:
#         seasons.append("Summer")

# arrival_mode = np.random.choice(
#     ["Walk-in","Ambulance","Referral"],
#     N_VISITS,
#     p=[0.7,0.2,0.1]
# )

# chief_complaints = np.random.choice([
#     "Chest pain","Fever","Shortness of breath","Abdominal pain",
#     "Headache","Trauma","Dizziness","Vomiting",
#     "Weakness","Palpitations","Seizure","Cough"
# ], N_VISITS)

# pain_score = np.random.randint(0,11,N_VISITS)

# symptom_duration = np.random.exponential(scale=12,size=N_VISITS).clip(0,240)

# ed_crowding = np.random.choice(
#     ["Low","Moderate","High"],
#     N_VISITS,
#     p=[0.3,0.5,0.2]
# )

# data = pd.DataFrame({
#     "visit_id":[f"V{i:07d}" for i in range(N_VISITS)],
#     "patient_id":np.random.choice(patient_ids,N_VISITS),
#     "arrival_datetime":visit_times,
#     "season":seasons,
#     "arrival_mode":arrival_mode,
#     "chief_complaint":chief_complaints,
#     "pain_score":pain_score,
#     "symptom_duration_hours":symptom_duration.round(1),
#     "ED_crowding_level":ed_crowding
# })

# data.to_csv("encounters_realistic.csv",index=False)



# import numpy as np
# import pandas as pd
# import random
# from datetime import datetime, timedelta

# np.random.seed(42)
# random.seed(42)

# # -----------------------------
# # CONFIG
# # -----------------------------
# N_VISITS = 120000
# PATIENT_POOL = 50000

# patient_ids = [f"P{i:06d}" for i in range(PATIENT_POOL)]

# # -----------------------------
# # HELPERS
# # -----------------------------
# def random_datetime(start, end):
#     return start + timedelta(seconds=random.randint(0, int((end-start).total_seconds())))

# def get_season(dt):
#     if dt.month in [6,7,8,9]:
#         return "Monsoon"
#     elif dt.month in [12,1,2]:
#         return "Winter"
#     else:
#         return "Summer"

# def get_shift(hour):
#     if 6 <= hour < 14:
#         return "Morning"
#     elif 14 <= hour < 22:
#         return "Afternoon"
#     else:
#         return "Night"

# def symptom_combo():
#     combos = [
#         ["Chest pain","Sweating"],
#         ["Fever","Cough"],
#         ["Headache","Vomiting"],
#         ["Shortness of breath"],
#         ["Abdominal pain"],
#         ["Dizziness"],
#         ["Trauma"],
#         ["Palpitations"],
#         ["Weakness"],
#         ["Seizure"]
#     ]
#     return random.choice(combos)

# # -----------------------------
# # VISIT DATASET
# # -----------------------------
# start = datetime(2023,1,1)
# end = datetime(2025,1,1)

# visit_rows = []

# facility_choices = ["ER","OPD","UrgentCare"]
# facility_probs = [0.35,0.45,0.20]

# for i in range(N_VISITS):

#     arrival = random_datetime(start,end)
#     facility = np.random.choice(facility_choices,p=facility_probs)
#     symptoms = symptom_combo()

#     visit_rows.append({
#         "visit_id": f"V{i:07d}",
#         "patient_id": random.choice(patient_ids),
#         "facility_type": facility,
#         "arrival_datetime": arrival,
#         "day_of_week": arrival.strftime("%A"),
#         "hour_of_day": arrival.hour,
#         "shift": get_shift(arrival.hour),
#         "season": get_season(arrival),
#         "arrival_mode": np.random.choice(
#             ["Walk-in","Ambulance","Referral"],
#             p=[0.7,0.2,0.1]
#         ),
#         "chief_complaint": symptoms[0],
#         "symptom_list": ", ".join(symptoms),
#         "symptom_duration_hours": np.random.exponential(10),
#         "pain_score": np.random.randint(0,11),
#         "suspected_category": np.random.choice([
#             "Cardiac","Respiratory","Infection","Trauma",
#             "Neurological","Metabolic","Psychiatric","General"
#         ]),
#         "red_flag_present": np.random.choice([True,False],p=[0.2,0.8]),
#         "ED_crowding_level": np.random.choice(["Low","Moderate","High"],p=[0.3,0.5,0.2]),
#         "department_load_index": np.random.uniform(0,1),
#         "bed_status": np.random.choice(["Available","Limited","Full"],p=[0.5,0.3,0.2]),
#         "triage_duration_minutes": np.random.randint(2,20)
#     })

# visit_df = pd.DataFrame(visit_rows)

# # -----------------------------
# # VITALS DATASET
# # -----------------------------
# vitals_rows = []

# for vid in visit_df["visit_id"]:

#     hr = np.random.normal(85,20)
#     bp_sys = np.random.normal(120,20)
#     bp_dia = np.random.normal(80,10)
#     rr = np.random.normal(18,5)
#     spo2 = np.random.normal(97,2)
#     temp = np.random.normal(37,0.7)

#     vitals_rows.append({
#         "visit_id": vid,
#         "heart_rate": round(hr,1),
#         "systolic_bp": round(bp_sys,1),
#         "diastolic_bp": round(bp_dia,1),
#         "respiratory_rate": round(rr,1),
#         "oxygen_saturation": round(spo2,1),
#         "temperature": round(temp,1),
#         "pain_score_clinician": np.random.randint(0,11),
#         "gcs_score": np.random.choice([15,14,13,12,11,10,9,8],p=[0.7,0.1,0.08,0.05,0.03,0.02,0.01,0.01]),
#         "mental_status": np.random.choice(["Alert","Drowsy","Confused","Unresponsive"],p=[0.7,0.15,0.1,0.05]),
#         "oxygen_support": np.random.choice(["None","Nasal","Mask","HighFlow"],p=[0.7,0.15,0.1,0.05]),
#         "measurement_quality_flag": np.random.choice(["Good","Questionable"],p=[0.95,0.05])
#     })

# vitals_df = pd.DataFrame(vitals_rows)

# # -----------------------------
# # CLINICAL NOTES DATASET
# # -----------------------------
# note_templates = [
#     "Patient reports {symptom}. Appears uncomfortable.",
#     "Complains of {symptom}. Vitals monitored.",
#     "Presented with {symptom}. Under observation.",
#     "Family reports {symptom}. Needs evaluation.",
#     "{symptom} noted. Patient cooperative.",
# ]

# notes_rows = []

# for idx,row in visit_df.iterrows():

#     symptom = row["chief_complaint"]
#     template = random.choice(note_templates)

#     notes_rows.append({
#         "visit_id": row["visit_id"],
#         "note_timestamp": row["arrival_datetime"],
#         "author_role": np.random.choice(["Nurse","TriageOfficer"]),
#         "chief_complaint_text": f"Patient states {symptom}",
#         "symptom_description_text": template.format(symptom=symptom),
#         "nurse_observation_text": random.choice([
#             "Stable appearance",
#             "Anxious",
#             "Mild distress",
#             "Severe discomfort"
#         ]),
#         "behavioral_notes": random.choice([
#             "Calm","Restless","Cooperative","Agitated"
#         ]),
#         "risk_comment": random.choice([
#             "Monitor closely","Low concern","Needs review","Escalate if worsens"
#         ]),
#         "triage_summary": f"Initial triage completed for {symptom}"
#     })

# notes_df = pd.DataFrame(notes_rows)

# # -----------------------------
# # SAVE FILES
# # -----------------------------
# visit_df.to_csv("visit_dataset.csv",index=False)
# vitals_df.to_csv("vitals_dataset.csv",index=False)
# notes_df.to_csv("clinical_notes_dataset.csv",index=False)

# print("Datasets generated successfully.")


# import pandas as pd
# import numpy as np
# import random

# np.random.seed(42)

# visit_df = pd.read_csv(r'C:\Users\Nidhi\OneDrive\Desktop\INT\IITM ENERGY CONSORTIUM\SNU CLG\HACKATHONS\NIT PRAG KaniAI\visit_dataset.csv')

# esi_levels = [1,2,3,4,5]
# esi_probs = [0.10,0.20,0.30,0.25,0.15]

# def risk_from_esi(esi):
#     return {
#         1:"Critical",
#         2:"High",
#         3:"Medium",
#         4:"Low",
#         5:"Low"
#     }[esi]

# def dept_from_category(cat):
#     mapping = {
#         "Cardiac":"Cardiology",
#         "Respiratory":"Pulmonology",
#         "Infection":"GeneralMedicine",
#         "Trauma":"Emergency",
#         "Neurological":"Neurology",
#         "Metabolic":"GeneralMedicine",
#         "Psychiatric":"Psychiatry",
#         "General":"GeneralMedicine"
#     }
#     return mapping.get(cat,"GeneralMedicine")

# rows = []

# for _,row in visit_df.iterrows():

#     esi = np.random.choice(esi_levels,p=esi_probs)
#     risk = risk_from_esi(esi)

#     dept = dept_from_category(row["suspected_category"])

#     admit_flag = np.random.choice([True,False],p=[0.3,0.7]) if esi<=3 else False

#     override = np.random.choice([True,False],p=[0.05,0.95])

#     rows.append({
#         "visit_id": row["visit_id"],
#         "esi_level": esi,
#         "risk_level": risk,
#         "urgency_category": np.random.choice([
#             "Immediate","Urgent","Semi-Urgent","Non-Urgent"
#         ]),
#         "department_assigned": dept,
#         "red_flag_triggered": row["red_flag_present"],
#         "disposition": np.random.choice([
#             "Discharge","Admit","ICU","Observation"
#         ],p=[0.5,0.25,0.1,0.15]),
#         "admission_required_flag": admit_flag,
#         "time_to_physician_minutes": np.random.randint(1,60),
#         "escalation_required": np.random.choice([True,False],p=[0.1,0.9]),
#         "triage_confidence_score": round(np.random.uniform(0.6,0.99),2),
#         "uncertainty_flag": np.random.choice([True,False],p=[0.1,0.9]),
#         "clinician_override_flag": override,
#         "override_reason": random.choice([
#             "Clinical judgement",
#             "Incomplete data",
#             "Atypical presentation",
#             "Protocol adjustment",
#             None
#         ]) if override else None,
#         "adverse_event_risk": round(np.random.uniform(0,0.3),2),
#         "deterioration_probability": round(np.random.uniform(0,0.4),2)
#     })

# triage_outcome_df = pd.DataFrame(rows)

# triage_outcome_df.to_csv("triage_outcome_dataset.csv",index=False)

# print("Triage outcome dataset generated.")

import numpy as np
import pandas as pd
import random

np.random.seed(42)

# Load visit dataset to get patient IDs
visit_df = pd.read_csv(r'C:\Users\Nidhi\OneDrive\Desktop\INT\IITM ENERGY CONSORTIUM\SNU CLG\HACKATHONS\NIT PRAG KaniAI\visit_dataset.csv')

patient_ids = visit_df["patient_id"].unique()

genders = ["Male","Female","Other"]
blood_groups = ["A+","A-","B+","B-","O+","O-","AB+","AB-"]

ethnicity_groups = [
    "North Indian","South Indian","East Indian","West Indian",
    "Tribal","Other"
]

ses_levels = ["Low","Middle","High"]
education_levels = ["None","Primary","Secondary","Graduate","Postgraduate"]
employment_status = ["Unemployed","Employed","Student","Retired"]
insurance_types = ["Government","Private","None"]

smoker_status = ["Never","Former","Current"]
alcohol_use = ["None","Occasional","Frequent"]
activity_levels = ["Low","Moderate","High"]

rows = []

for pid in patient_ids:

    age = np.random.randint(0,90)

    rows.append({
        "patient_id": pid,
        "age": age,
        "gender": random.choice(genders),
        "blood_group": random.choice(blood_groups),
        "ethnicity_group": random.choice(ethnicity_groups),
        "socioeconomic_status": np.random.choice(ses_levels,p=[0.4,0.4,0.2]),
        "education_level": random.choice(education_levels),
        "employment_status": random.choice(employment_status),
        "insurance_type": random.choice(insurance_types),
        "urban_rural": np.random.choice(["Urban","Rural"],p=[0.6,0.4]),
        "living_alone_flag": np.random.choice([True,False],p=[0.2,0.8]),
        "smoker_status": random.choice(smoker_status),
        "alcohol_use": random.choice(alcohol_use),
        "bmi": round(np.random.normal(25,5),1),
        "physical_activity_level": random.choice(activity_levels),
        "distance_to_hospital_km": round(np.random.uniform(0.5,50),1),
        "regular_primary_care_flag": np.random.choice([True,False],p=[0.7,0.3]),
        "medication_adherence_risk": np.random.choice(["Low","Medium","High"],p=[0.6,0.3,0.1]),
        "chronic_disease_count": np.random.poisson(1),
        "pregnancy_flag": True if age>=18 and age<=45 and random.random()<0.05 else False,
        "frailty_score": round(np.random.uniform(0,1),2) if age>65 else 0
    })

demographics_df = pd.DataFrame(rows)

demographics_df.to_csv("patient_demographics_dataset.csv",index=False)

print("Patient demographics dataset generated.")
