from pydantic import BaseModel, Field

class ProvenanceRequest(BaseModel):
    project_id: str
    provider: str  # "gemini" or "qwen"
    prompt: str
    create_doc: bool = Field(default=False) # The Opt-in toggle