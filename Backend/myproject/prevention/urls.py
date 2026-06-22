from django.urls import path
from .views import PreventionActionView

urlpatterns = [
    path('prevention', PreventionActionView.as_view(), name='prevention_action'),
]
