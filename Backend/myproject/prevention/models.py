from mongoengine import Document, StringField, IntField, ReferenceField
from simulation.models import Simulation


class PreventionAction(Document):
    simulation_id = ReferenceField(Simulation, required=False)
    action_type = StringField(required=True, choices=['vaccination', 'mosquito_control', 'forest_restore'])
    effectiveness = IntField(required=True, min_value=0, max_value=100)
    day_applied = IntField(required=True, min_value=1)
