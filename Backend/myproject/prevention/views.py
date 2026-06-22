from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from .serializers import PreventionActionSerializer
from .models import PreventionAction
from simulation.models import Simulation


class PreventionActionView(APIView):
    """Applies prevention actions and saves them to the simulation history."""

    def post(self, request):
        serializer = PreventionActionSerializer(data=request.data)
        if not serializer.is_valid():
            return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

        data = serializer.validated_data
        simulation = None
        if data.get('simulation_id'):
            simulation = Simulation.objects(id=data['simulation_id']).first()
            if not simulation:
                return Response({'detail': 'Simulation not found.'}, status=status.HTTP_404_NOT_FOUND)

        PreventionAction(
            simulation_id=simulation,
            action_type=data['action_type'],
            effectiveness=data['effectiveness'],
            day_applied=data['day_applied'],
        ).save()

        return Response({'detail': 'Prevention action recorded.'}, status=status.HTTP_201_CREATED)
