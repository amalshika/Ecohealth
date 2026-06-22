from rest_framework import serializers


class EcosystemScoreSerializer(serializers.Serializer):
    human_health = serializers.IntegerField()
    animal_health = serializers.IntegerField()
    environment_health = serializers.IntegerField()
    total_score = serializers.IntegerField()
    status = serializers.CharField()
