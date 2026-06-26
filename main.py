import google.generativeai as genai
from pymongo import MongoClient
from analyser import get_contribution_score

# 1. SETUP
genai.configure(api_key="")
client = MongoClient("")
db = client["provenance_db"]
logs = db.audit_logs

def run_interactive_demo():
    model = genai.GenerativeModel('models/gemini-3.5-flash')
    
    # 2. PROMPT
    user_prompt = input("Enter your prompt for the AI: ")
    print("\nGenerating AI response...")
    ai_resp = model.generate_content(user_prompt).text
    
    print(f"\n--- AI DRAFT ---\n{ai_resp}\n-----------------")
    
    # 3. SAVE INITIAL
    doc_id = logs.insert_one({"prompt": user_prompt, "ai_version": ai_resp}).inserted_id
    
    # 4. HUMAN EDIT
    print("\nPlease finalize the text (or copy-paste it and modify):")
    human_ver = input("Your version: ")
    
    # 5. CONTENT-AWARE ANALYSIS
    score = get_contribution_score(ai_resp, human_ver)
    
    # 6. UPDATE DB
    logs.update_one({"_id": doc_id}, {"$set": {"human_version": human_ver, "score": score}})
    
    print(f"\nPipeline Complete!")
    print(f"Content Authenticity Score (AI DNA remaining): {score}%")
    print(f"Audit log updated in MongoDB with ID: {doc_id}")

if __name__ == "__main__":
    run_interactive_demo()