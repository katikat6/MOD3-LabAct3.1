from django.core.management.base import BaseCommand
from core.models import SensorNode, TelemetryData
import random

class Command(BaseCommand):
    help = 'Generates live telemetry readings for all sensors'

    def handle(self, *args, **kwargs):
        nodes = SensorNode.objects.all()
        self.stdout.write('Broadcasting live sensor readings...')

        for node in nodes:
            TelemetryData.objects.create(
                node=node,
                soil_moisture=round(random.uniform(30.0, 60.0), 1),
                soil_temperature=round(random.uniform(22.0, 28.0), 1),
                soil_ph=round(random.uniform(5.5, 7.5), 1),
                air_temperature=round(random.uniform(26.0, 34.0), 1),
                humidity=round(random.uniform(60.0, 90.0), 1),
                leaf_wetness=round(random.uniform(0.0, 10.0), 1)
            )
            
        self.stdout.write(self.style.SUCCESS('Success! Telemetry data generated.'))