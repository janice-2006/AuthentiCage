import difflib

def get_contribution_score(ai_content, human_content):
    """
    Calculates AI contribution by comparing the sequence 
    of the AI draft against the human finalized version.
    """
    # SequenceMatcher compares the two strings and returns a similarity ratio (0.0 to 1.0)
    matcher = difflib.SequenceMatcher(None, ai_content, human_content)
    similarity = matcher.ratio()
    
    # Convert to percentage
    score = similarity * 100
    return round(score, 2)