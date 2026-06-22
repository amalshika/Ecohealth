from rest_framework import serializers
from .models import Disease


class DiseaseSerializer(serializers.Serializer):
    name = serializers.CharField(max_length=100)
    description = serializers.CharField()
    symptoms = serializers.ListField(child=serializers.CharField())
    transmission_method = serializers.CharField()
    risk_level = serializers.CharField()
