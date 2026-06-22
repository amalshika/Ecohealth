from rest_framework import serializers


class PreventionActionSerializer(serializers.Serializer):
    simulation_id = serializers.CharField(required=False)
    action_type = serializers.ChoiceField(choices=['vaccination', 'mosquito_control', 'forest_restore'])
    effectiveness = serializers.IntegerField(min_value=0, max_value=100)
    day_applied = serializers.IntegerField(min_value=1)
