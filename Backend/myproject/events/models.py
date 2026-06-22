import random
from mongoengine import Document, StringField, IntField, ReferenceField


class Event(Document):
    name = StringField(required=True, max_length=100)
    event_type = StringField(required=True)
    impact_percentage = IntField(required=True, min_value=0, max_value=100)
    day_triggered = IntField(required=True, min_value=1)
    simulation_id = ReferenceField('simulation.Simulation', required=True)

    @classmethod
    def generate_random_event(cls, simulation, day):
        event_types = [
            ('Heavy Rain', 'weather', 15),
            ('Drought', 'weather', 20),
            ('Forest Fire', 'disaster', 35),
            ('Mosquito Outbreak', 'vector', 30),
            ('Animal Migration', 'ecology', 20),
            ('Mass Vaccination', 'prevention', 25),
        ]
        name, event_type, impact = random.choice(event_types)
        event = cls(
            name=name,
            event_type=event_type,
            impact_percentage=impact,
            day_triggered=day,
            simulation_id=simulation,
        )
        event.save()
        return event

    def apply(self, data):
        if self.name == 'Heavy Rain':
            data['mosquito_population'] += int(data['mosquito_population'] * 0.2)
        elif self.name == 'Drought':
            data['pollution_level'] = min(100, data['pollution_level'] + 10)
        elif self.name == 'Forest Fire':
            data['forest_destruction'] = min(100, data['forest_destruction'] + 20)
            data['pollution_level'] = min(100, data['pollution_level'] + 15)
        elif self.name == 'Mosquito Outbreak':
            data['mosquito_population'] += int(data['mosquito_population'] * 0.35)
        elif self.name == 'Animal Migration':
            data['animal_population'] += int(data['animal_population'] * 0.25)
            data['forest_destruction'] = max(0, data['forest_destruction'] - 5)
        elif self.name == 'Mass Vaccination':
            data['vaccination_rate'] = min(100, data['vaccination_rate'] + 15)
