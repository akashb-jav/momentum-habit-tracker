# Momentum backend: the program that will look after the data.
# Run it with:  fastapi dev main.py
import random
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(title="Momentum API")

# Browsers stop a page from reading replies from a different address or port
# unless that server says it is allowed. This is our allow list, a bit like
# a permit rule in a firewall. Our frontend runs on port 5173.
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_methods=["*"],
    allow_headers=["*"],
)


# "When someone sends GET /api/health, run this function."
# FastAPI turns the Python dictionary into JSON for us.
@app.get("/api/health")
def health():
    return {"status": "ok", "message": "Hello from the Momentum backend!"}



quotes = [
    "Small steps every day.",
    "Done is better than perfect.",
    "Keep the streak alive.",
    "With momentum, small wins feed the next step. ",
    "Lock in before you feel ready",
    "Lock in on boring reps.",
    "Treat slow months like lore, not a loss.",
    "If I fall, I want to fall forward. -- Denzel Washington",
    "I can accept failure. Everyone fails at something. But I can't accept not trying. -- Michael Jordan",
    "Talent without working hard is nothing. -- Cristiano Ronaldo"

]
@app.get("/api/quote")
def quote():
    return {"message": random.choice(quotes)}