from pydantic import BaseModel
from typing import List

class TeamRegistration(BaseModel):
    teamName: str
    caseId: str
    captain: str
    members: List[str]