from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from .models import Event
from .serializers import EventSerializer
from simulation.models import Simulation


class EventListView(APIView):
    """Returns all events linked to a specific simulation."""

    def get(self, request, simulation_id):
        simulation = Simulation.objects(id=simulation_id).first()
        if not simulation:
            return Response({'detail': 'Simulation not found.'}, status=status.HTTP_404_NOT_FOUND)

        events = Event.objects(simulation_id=simulation).order_by('day_triggered')
        serializer = EventSerializer(events, many=True)
        return Response(serializer.data, status=status.HTTP_200_OK)
