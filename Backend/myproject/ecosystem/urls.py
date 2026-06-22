from django.urls import path
from .views import EcosystemScoreView

urlpatterns = [
    path('ecosystem-score/<str:simulation_id>', EcosystemScoreView.as_view(), name='ecosystem_score'),
]
