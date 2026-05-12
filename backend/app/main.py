from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.api import auth
from app.api import workouts
from app.api import threats, mitigations

app = FastAPI(title="Secure Training Grounds API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth.router, prefix="/auth", tags=["auth"])
app.include_router(workouts.router, prefix="/workouts", tags=["workouts"])
app.include_router(threats.router, tags=["threats"])
app.include_router(mitigations.router, tags=["mitigations"])

@app.get("/health")
def health_check():
    return {"status": "ok"}
