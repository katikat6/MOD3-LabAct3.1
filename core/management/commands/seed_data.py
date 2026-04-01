from django.core.management.base import BaseCommand
from faker import Faker
import random
from core.models import Farmer, Farm, SensorNode

class Command(BaseCommand):
    help = 'Automatically populates the database with FarmShield test data'

    def handle(self, *args, **kwargs):
        fake = Faker()
        self.stdout.write('Planting data seeds...')

        farmers = []
        
        main_farmer = Farmer.objects.create(
            first_name='Florence Kate',
            last_name='Amaro',
            sms_phone_number='09123456789',
            email_address='florence.amaro@farmshield.com'
        )
        farmers.append(main_farmer)

        for _ in range(4):
            farmer = Farmer.objects.create(
                first_name=fake.first_name(),
                last_name=fake.last_name(),
                sms_phone_number=fake.phone_number()[:20],
                email_address=fake.unique.email()
            )
            farmers.append(farmer)

        farms = []
        crops = ['Cacao', 'Rice', 'Banana']
        for _ in range(10):
            farm = Farm.objects.create(
                farmer=random.choice(farmers),
                farm_name=f"{fake.last_name()} Farm",
                location_coordinates=f"{fake.latitude()}, {fake.longitude()}",
                area_size=round(random.uniform(1.0, 50.0), 2),
                crop_type_list_text=random.choice(crops)
            )
            farms.append(farm)

        for _ in range(20):
            SensorNode.objects.create(
                farm=random.choice(farms),
                serial_number=f"SN-{fake.unique.random_int(min=1000, max=9999)}",
                status_active=True,
                location_coordinates=f"{fake.latitude()}, {fake.longitude()}"
            )

        self.stdout.write(self.style.SUCCESS('Success! Your database is now populated!'))