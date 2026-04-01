from django.contrib import admin
from django.urls import path
from core import views

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/nodes/', views.get_sensor_nodes),
    path('api/telemetry/summary/', views.get_farm_summary),
    path('api/telemetry/<str:serial_number>/', views.get_node_telemetry),
    path('api/history/<str:serial_number>/', views.get_node_history),
    path('api/farms/', views.get_farms),
    path('api/login/', views.login_farmer),
]