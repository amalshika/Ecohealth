from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from .models import EcosystemScore
from simulation.models import Simulation


class EcosystemScoreView(APIView):
    """Fetch ecosystem score for a given simulation."""

    def get(self, request, simulation_id):
        simulation = Simulation.objects(id=simulation_id).first()
        if not simulation:
            return Response({'detail': 'Simulation not found.'}, status=status.HTTP_404_NOT_FOUND)

        score = EcosystemScore.objects(simulation_id=simulation).first()
        if not score:
            return Response({'detail': 'Ecosystem score not calculated yet.'}, status=status.HTTP_404_NOT_FOUND)

        return Response(
            {
                'human_health': score.human_health,
                'animal_health': score.animal_health,
                'environment_health': score.environment_health,
                'total_score': score.total_score,
                'status': score.status,
            },
            status=status.HTTP_200_OK,
        )
