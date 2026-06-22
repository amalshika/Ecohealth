from rest_framework import serializers


class EventSerializer(serializers.Serializer):
    name = serializers.CharField()
    event_type = serializers.CharField()
    impact_percentage = serializers.IntegerField()
    day_triggered = serializers.IntegerField()
