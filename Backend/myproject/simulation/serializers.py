from rest_framework import serializers
from .models import Simulation, SimulationResult


class SimulationResultSerializer(serializers.Serializer):
    day = serializers.IntegerField()
    infected = serializers.IntegerField()
    recovered = serializers.IntegerField()
    deaths = serializers.IntegerField()


class SimulationSerializer(serializers.Serializer):
    disease_name = serializers.CharField(max_length=100)
    human_population = serializers.IntegerField(min_value=0)
    animal_population = serializers.IntegerField(min_value=0)
    mosquito_population = serializers.IntegerField(min_value=0)
    pollution_level = serializers.IntegerField(min_value=0, max_value=100)
    forest_destruction = serializers.IntegerField(min_value=0, max_value=100)
    vaccination_rate = serializers.IntegerField(min_value=0, max_value=100)
    total_days = serializers.IntegerField(min_value=1)


class EcosystemScoreSerializer(serializers.Serializer):
    human_health = serializers.IntegerField()
    animal_health = serializers.IntegerField()
    environment_health = serializers.IntegerField()
    total_score = serializers.IntegerField()
    status = serializers.CharField()
