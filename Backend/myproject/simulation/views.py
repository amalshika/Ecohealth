from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from .serializers import SimulationSerializer
from .services import SimulationEngine
from .models import Simulation, SimulationResult
from ecosystem.models import EcosystemScore


class SimulationView(APIView):
    """API entrypoint for simulation execution and history retrieval."""

    def post(self, request):
        serializer = SimulationSerializer(data=request.data)
        if not serializer.is_valid():
            return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

        engine = SimulationEngine(serializer.validated_data)
        payload = engine.run()

        return Response(
            {
                'disease': payload['simulation'].disease_name,
                'results': [
                    {
                        'day': result.day,
                        'infected': result.infected,
                        'recovered': result.recovered,
                        'deaths': result.deaths,
                    }
                    for result in payload['results']
                ],
                'total_infected': payload['results'][-1].infected if payload['results'] else 0,
                'total_recovered': payload['results'][-1].recovered if payload['results'] else 0,
                'total_deaths': payload['results'][-1].deaths if payload['results'] else 0,
                'ecosystem_score': payload['ecosystem_score']['total_score'],
                'status': payload['ecosystem_score']['status'],
                'insights': payload['insights'],
                'events': payload['events'],
            },
            status=status.HTTP_201_CREATED,
        )

    def get(self, request):
        simulations = Simulation.objects.order_by('-created_at').limit(20)
        history = []
        for simulation in simulations:
            score = EcosystemScore.objects(simulation_id=simulation).first()
            history.append(
                {
                    'simulation_id': str(simulation.id),
                    'disease_name': simulation.disease_name,
                    'created_at': simulation.created_at.isoformat(),
                    'ecosystem_score': score.total_score if score else None,
                }
            )
        return Response({'history': history})
