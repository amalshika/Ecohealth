from django.urls import path
from .views import EventListView

urlpatterns = [
    path('events/<str:simulation_id>', EventListView.as_view(), name='simulation_events'),
]
