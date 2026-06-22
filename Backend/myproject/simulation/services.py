import random
from datetime import datetime
from .models import Simulation, SimulationResult
from diseases.models import Disease
from events.models import Event
from ecosystem.models import EcosystemScore
from prevention.models import PreventionAction


class SimulationEngine:
    """Reusable engine for running disease ecosystem simulations."""

    VECTOR_DISEASES = {'Dengue', 'Malaria'}
    ANIMAL_CONTACT_DISEASES = {'Rabies', 'Bird Flu', 'Avian Flu'}

    def __init__(self, simulation_data):
        self.data = simulation_data
        self.insights = []
        self.event_log = []

    def run(self):
        disease = Disease.objects(name=self.data['disease_name']).first()
        if not disease:
            disease = Disease(
                name=self.data['disease_name'],
                description='Generated disease profile.',
                symptoms=['fever', 'fatigue'],
                transmission_method='unknown',
                risk_level='medium',
            )
            disease.save()

        simulation = Simulation(**self.data)
        simulation.save()
        self.simulation = simulation

        current_infected = max(1, int(self.data['human_population'] * 0.01))
        current_recovered = 0
        current_deaths = 0

        results = []

        for day in range(1, self.data['total_days'] + 1):
            self.apply_random_event(simulation, day)
            infection_rate = self.base_infection_rate(disease.name)
            infection_rate = self.apply_environmental_factors(infection_rate)
            infection_rate = self.apply_prevention(disease.name, infection_rate, day)

            new_infections = self.estimate_new_infections(current_infected, infection_rate)
            new_recoveries = self.estimate_recoveries(current_infected)
            new_deaths = self.estimate_deaths(current_infected)

            current_infected += new_infections - new_recoveries - new_deaths
            current_recovered += new_recoveries
            current_deaths += new_deaths

            current_infected = max(0, current_infected)

            results.append(
                SimulationResult(
                    simulation_id=simulation,
                    day=day,
                    infected=current_infected,
                    recovered=current_recovered,
                    deaths=current_deaths,
                )
            )

        SimulationResult.objects.insert(results)

        score = self.calculate_ecosystem_score()
        EcosystemScore(
            simulation_id=simulation,
            human_health=score['human_health'],
            animal_health=score['animal_health'],
            environment_health=score['environment_health'],
            total_score=score['total_score'],
            status=score['status'],
        ).save()

        return {
            'simulation': simulation,
            'results': results,
            'ecosystem_score': score,
            'insights': self.insights,
            'events': self.event_log,
        }

    def base_infection_rate(self, disease_name):
        base_rate = 0.04
        if disease_name in self.VECTOR_DISEASES:
            base_rate += 0.06
        if disease_name in self.ANIMAL_CONTACT_DISEASES:
            base_rate += 0.05
        return min(base_rate, 0.5)

    def apply_environmental_factors(self, infection_rate):
        pollution_factor = self.data['pollution_level'] / 200
        forest_factor = self.data['forest_destruction'] / 180
        mosquito_factor = self.data['mosquito_population'] / max(1, self.data['human_population'])

        infection_rate += pollution_factor * 0.12
        infection_rate += forest_factor * 0.1
        infection_rate += mosquito_factor * 0.14

        self.insights.append(
            f"Environmental factors changed spread by {round((pollution_factor + forest_factor + mosquito_factor) * 100, 1)}%"
        )
        return min(infection_rate, 0.85)

    def apply_prevention(self, disease_name, infection_rate, day):
        # Vaccination reduces baseline infection.
        if self.data['vaccination_rate'] > 0:
            vacc_effect = self.data['vaccination_rate'] / 100 * 0.24
            infection_rate -= vacc_effect
            self.insights.append(f"Vaccination rate reduced infection rate by {round(vacc_effect * 100, 1)}%")

        # Apply prevention actions saved for this simulation.
        actions = PreventionAction.objects(simulation_id=self.simulation, day_applied__lte=day)
        for action in actions:
            if action.action_type == 'vaccination':
                effect = action.effectiveness / 100 * 0.28
                infection_rate -= effect
                self.insights.append(
                    f"Applied vaccination action (day {action.day_applied}) reducing spread by {round(effect * 100, 1)}%"
                )
            elif action.action_type == 'mosquito_control' and disease_name in self.VECTOR_DISEASES:
                effect = action.effectiveness / 100 * 0.3
                infection_rate -= effect
                self.insights.append(
                    f"Applied mosquito control (day {action.day_applied}) reducing vector spread by {round(effect * 100, 1)}%"
                )
            elif action.action_type == 'forest_restore':
                effect = action.effectiveness / 100 * 0.2
                infection_rate -= effect
                self.insights.append(
                    f"Applied forest restoration (day {action.day_applied}) reducing animal spillover by {round(effect * 100, 1)}%"
                )

        return max(infection_rate, 0.01)

    def estimate_new_infections(self, current_infected, infection_rate):
        susceptible = self.data['human_population'] - current_infected
        return max(0, int(susceptible * infection_rate))

    def estimate_recoveries(self, current_infected):
        return int(current_infected * 0.08)

    def estimate_deaths(self, current_infected):
        return int(current_infected * 0.01)

    def calculate_ecosystem_score(self):
        human_health = max(0, 100 - (self.data['pollution_level'] * 0.5) - (self.data['forest_destruction'] * 0.4))
        animal_health = max(0, 100 - (self.data['forest_destruction'] * 0.5) - (self.data['pollution_level'] * 0.2))
        environment_health = max(0, 100 - (self.data['pollution_level'] * 0.7) - (self.data['forest_destruction'] * 0.3))
        total_score = int((human_health + animal_health + environment_health) / 3)

        status = 'Critical'
        if total_score > 80:
            status = 'Healthy'
        elif total_score > 60:
            status = 'Stable'
        elif total_score > 30:
            status = 'Warning'

        return {
            'human_health': int(human_health),
            'animal_health': int(animal_health),
            'environment_health': int(environment_health),
            'total_score': total_score,
            'status': status,
        }

    def apply_random_event(self, simulation, day):
        event_chance = random.random()
        if event_chance < 0.18:
            event = Event.generate_random_event(simulation, day)
            self.event_log.append(event.name)
            event.apply(self.data)
