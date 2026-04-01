from django.db import models

class Farmer(models.Model):
    first_name = models.CharField(max_length=100)
    last_name = models.CharField(max_length=100)
    sms_phone_number = models.CharField(max_length=20)
    email_address = models.EmailField(unique=True)

    def __str__(self):
        return f"{self.first_name} {self.last_name}"

class Farm(models.Model):
    farmer = models.ForeignKey(Farmer, on_delete=models.CASCADE)
    farm_name = models.CharField(max_length=200)
    location_coordinates = models.CharField(max_length=100)
    area_size = models.DecimalField(max_digits=10, decimal_places=2)
    crop_type_list_text = models.TextField()

    def __str__(self):
        return self.farm_name

class SensorNode(models.Model):
    farm = models.ForeignKey(Farm, on_delete=models.CASCADE)
    serial_number = models.CharField(max_length=100, unique=True)
    status_active = models.BooleanField(default=True)
    location_coordinates = models.CharField(max_length=100)

    def __str__(self):
        return self.serial_number

class TelemetryData(models.Model):
    node = models.ForeignKey(SensorNode, on_delete=models.CASCADE)
    timestamp = models.DateTimeField(auto_now_add=True)
    soil_moisture = models.FloatField()
    soil_temperature = models.FloatField()
    soil_ph = models.FloatField()
    air_temperature = models.FloatField()
    humidity = models.FloatField()
    leaf_wetness = models.FloatField()

    def __str__(self):
        return f"Reading for Node {self.node.serial_number}"

class GeneratedInsight(models.Model):
    RISK_CHOICES = [
        ('Low', 'Low'),
        ('Med', 'Medium'),
        ('High', 'High'),
    ]
    farm = models.ForeignKey(Farm, on_delete=models.CASCADE)
    timestamp = models.DateTimeField(auto_now_add=True)
    risk_score = models.CharField(max_length=4, choices=RISK_CHOICES)
    insight_action_text = models.TextField()
    yield_forecast_text = models.TextField()

    def __str__(self):
        return f"{self.risk_score} Risk Insight for {self.farm.farm_name}"