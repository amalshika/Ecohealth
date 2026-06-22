from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from .models import Disease
from .serializers import DiseaseSerializer


class DiseaseListView(APIView):
    """API endpoint for listing diseases available in the ecosystem."""

    def get(self, request):
        diseases = Disease.objects.order_by('name')
        serializer = DiseaseSerializer(diseases, many=True)
        return Response(serializer.data, status=status.HTTP_200_OK)
