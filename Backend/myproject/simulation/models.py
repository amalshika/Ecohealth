from datetime import datetime
from mongoengine import Document, StringField, IntField, DateTimeField, ReferenceField


class Simulation(Document):
    disease_name = StringField(required=True, max_length=100)
    human_population = IntField(required=True, min_value=0)
    animal_population = IntField(required=True, min_value=0)
    mosquito_population = IntField(required=True, min_value=0)
    pollution_level = IntField(required=True, min_value=0, max_value=100)
    forest_destruction = IntField(required=True, min_value=0, max_value=100)
    vaccination_rate = IntField(required=True, min_value=0, max_value=100)
    total_days = IntField(required=True, min_value=1)
    created_at = DateTimeField(default=datetime.utcnow)


class SimulationResult(Document):
    simulation_id = ReferenceField(Simulation, required=True)
    day = IntField(required=True, min_value=1)
    infected = IntField(required=True, min_value=0)
    recovered = IntField(required=True, min_value=0)
    deaths = IntField(required=True, min_value=0)
