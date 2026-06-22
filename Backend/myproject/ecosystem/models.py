from mongoengine import Document, ReferenceField, IntField, StringField
from simulation.models import Simulation


class EcosystemScore(Document):
    simulation_id = ReferenceField(Simulation, required=True)
    human_health = IntField(required=True, min_value=0, max_value=100)
    animal_health = IntField(required=True, min_value=0, max_value=100)
    environment_health = IntField(required=True, min_value=0, max_value=100)
    total_score = IntField(required=True, min_value=0, max_value=100)
    status = StringField(required=True, choices=['Critical', 'Warning', 'Stable', 'Healthy'])
