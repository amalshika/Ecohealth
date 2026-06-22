from django.urls import path
from .views import DiseaseListView

urlpatterns = [
    path('diseases', DiseaseListView.as_view(), name='disease_list'),
]
