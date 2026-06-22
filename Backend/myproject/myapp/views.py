import json
from django.shortcuts import render
from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
from django.conf import settings
from django.contrib.auth.hashers import check_password, make_password
from pymongo import MongoClient
from .serializers import RegisterSerializer, LoginSerializer, AdminLoginSerializer


def home(request):
    return render(request, 'home.html')


def get_mongo_client():
    if settings.MONGO_URI:
        return MongoClient(settings.MONGO_URI)

    return MongoClient(
        host=settings.MONGO_HOST,
        port=settings.MONGO_PORT,
        username=settings.MONGO_USER or None,
        password=settings.MONGO_PASSWORD or None,
    )


def cors_json_response(data, status=200):
    response = JsonResponse(data, status=status)
    response['Access-Control-Allow-Origin'] = '*'
    response['Access-Control-Allow-Methods'] = 'POST, OPTIONS'
    response['Access-Control-Allow-Headers'] = 'Content-Type, Authorization'
    response['Access-Control-Allow-Credentials'] = 'true'
    return response


def parse_payload(request):
    if request.body:
        try:
            return json.loads(request.body.decode('utf-8'))
        except json.JSONDecodeError:
            pass

    return request.POST.dict() if hasattr(request, 'POST') else {}


@csrf_exempt
def register(request):
    if request.method == 'OPTIONS':
        return cors_json_response({}, status=204)

    if request.method != 'POST':
        return cors_json_response({'detail': 'Method not allowed'}, status=405)

    payload = parse_payload(request)
    if not payload:
        return cors_json_response({'detail': 'Invalid or empty request payload.'}, status=400)

    serializer = RegisterSerializer(data=payload)
    if not serializer.is_valid():
        return cors_json_response(serializer.errors, status=400)

    user_data = serializer.validated_data
    email = user_data['email'].strip().lower()
    full_name = user_data['full_name'].strip()
    client = get_mongo_client()
    db = client[settings.MONGO_DB]
    users_collection = db.users

    if users_collection.find_one({'email': email}):
        return cors_json_response({'email': ['A user with this email already exists.']}, status=400)

    user_document = {
        'full_name': full_name,
        'email': email,
        'password': make_password(user_data['password']),
    }
    users_collection.insert_one(user_document)

    return cors_json_response({'message': 'Registration successful.'}, status=201)


@csrf_exempt
def login(request):
    if request.method == 'OPTIONS':
        return cors_json_response({}, status=204)

    if request.method != 'POST':
        return cors_json_response({'detail': 'Method not allowed'}, status=405)

    payload = parse_payload(request)
    if not payload:
        return cors_json_response({'detail': 'Invalid or empty request payload.'}, status=400)

    serializer = LoginSerializer(data=payload)
    if not serializer.is_valid():
        return cors_json_response(serializer.errors, status=400)

    email = serializer.validated_data['email'].strip().lower()
    client = get_mongo_client()
    db = client[settings.MONGO_DB]
    users_collection = db.users
    user = users_collection.find_one({'email': email})

    if not user or not check_password(serializer.validated_data['password'], user.get('password', '')):
        return cors_json_response({'detail': 'Invalid email or password.'}, status=400)

    return cors_json_response({'message': 'Login successful.', 'user': {'email': user['email'], 'full_name': user.get('full_name')}}, status=200)


@csrf_exempt
def admin_login(request):
    if request.method == 'OPTIONS':
        return cors_json_response({}, status=204)

    if request.method != 'POST':
        return cors_json_response({'detail': 'Method not allowed'}, status=405)

    payload = parse_payload(request)
    if not payload:
        return cors_json_response({'detail': 'Invalid or empty request payload.'}, status=400)

    serializer = AdminLoginSerializer(data=payload)
    if not serializer.is_valid():
        return cors_json_response(serializer.errors, status=400)

    admin_key = getattr(settings, 'ADMIN_KEY', 'adminsecret123')
    if serializer.validated_data['admin_key'] != admin_key:
        return cors_json_response({'detail': 'Invalid admin key.'}, status=400)

    email = serializer.validated_data['email'].strip().lower()
    client = get_mongo_client()
    db = client[settings.MONGO_DB]
    users_collection = db.users
    user = users_collection.find_one({'email': email})

    if not user or not check_password(serializer.validated_data['password'], user.get('password', '')):
        return cors_json_response({'detail': 'Invalid admin email or password.'}, status=400)

    return cors_json_response({'message': 'Admin login successful.'}, status=200)
