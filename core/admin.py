from django.contrib import admin
from .models import Farmer, Farm, SensorNode, TelemetryData, GeneratedInsight

admin.site.register(Farmer)
admin.site.register(Farm)
admin.site.register(SensorNode)
admin.site.register(TelemetryData)
admin.site.register(GeneratedInsight)