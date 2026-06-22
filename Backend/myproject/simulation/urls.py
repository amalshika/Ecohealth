from django.urls import path
from .views import SimulationView

urlpatterns = [
    path('simulate', SimulationView.as_view(), name='simulate'),
    path('history', SimulationView.as_view(), name='simulation_history'),
]
