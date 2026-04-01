from rest_framework.decorators import api_view
from rest_framework.response import Response
from .models import SensorNode, TelemetryData, Farm, Farmer
from .serializers import SensorNodeSerializer, TelemetryDataSerializer, FarmSerializer

@api_view(['GET'])
def get_sensor_nodes(request):
    nodes = SensorNode.objects.all()
    serializer = SensorNodeSerializer(nodes, many=True)
    return Response(serializer.data)

@api_view(['GET'])
def get_node_telemetry(request, serial_number):
    try:
        node = SensorNode.objects.get(serial_number=serial_number)
        latest_reading = TelemetryData.objects.filter(node=node).latest('timestamp')
        
        serializer = TelemetryDataSerializer(latest_reading)
        return Response(serializer.data)
    except (SensorNode.DoesNotExist, TelemetryData.DoesNotExist):
        return Response({'error': 'No data found'}, status=404)


@api_view(['GET'])
def get_farm_summary(request):
    nodes = SensorNode.objects.all()
    total_moisture = 0
    total_temp = 0
    total_ph = 0
    count = 0

    for node in nodes:
        try:
            latest = TelemetryData.objects.filter(node=node).latest('timestamp')
            total_moisture += latest.soil_moisture
            total_temp += latest.soil_temperature
            total_ph += latest.soil_ph
            count += 1
        except TelemetryData.DoesNotExist:
            pass 

    if count > 0:
        return Response({
            'soil_moisture': round(total_moisture / count, 1),
            'soil_temperature': round(total_temp / count, 1),
            'soil_ph': round(total_ph / count, 1),
        })
        
    return Response({'error': 'No data available'}, status=404)


@api_view(['GET'])
def get_node_history(request, serial_number):
    try:
        node = SensorNode.objects.get(serial_number=serial_number)
        readings = TelemetryData.objects.filter(node=node).order_by('-timestamp')[:7]
        
        history_data = []
        for i, r in enumerate(reversed(readings)):
            history_data.append({
                'name': f'Read {i+1}',
                'moisture': r.soil_moisture
            })
            
        return Response(history_data)
    except SensorNode.DoesNotExist:
        return Response({'error': 'Node not found'}, status=404)  


@api_view(['GET'])
def get_farms(request):
    farms = Farm.objects.all()
    serializer = FarmSerializer(farms, many=True)
    return Response(serializer.data)


@api_view(['POST'])
def login_farmer(request):
    email = request.data.get('email', '').strip() 
    
    print("\n" + "="*40)
    print(f"REACT IS ASKING TO LOGIN: '{email}'")
    
    all_emails = Farmer.objects.values_list('email_address', flat=True)
    print(f"EMAILS ACTUALLY IN DATABASE: {list(all_emails)}")
    print("="*40 + "\n")

    try:
        farmer = Farmer.objects.get(email_address__iexact=email)
        
        return Response({
            'id': farmer.id,
            'first_name': farmer.first_name,
            'last_name': farmer.last_name
        })
    except Farmer.DoesNotExist:
        return Response({'error': 'No account found with this email.'}, status=404)