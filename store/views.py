from django.http import JsonResponse
from django.contrib.auth import authenticate, login, logout
from django.contrib.auth.models import User
from django.views.decorators.csrf import csrf_exempt
from .models import Book
import json

# ===== API الكتب =====
def books_api(request):
    response = JsonResponse(
        list(Book.objects.all().values(
            'id', 'title', 'author', 'category',
            'price', 'drive_link', 'emoji', 'is_new'
        )), safe=False
    )
    response["Access-Control-Allow-Origin"] = "*"
    return response

# ===== تسجيل حساب جديد =====
@csrf_exempt
def register_api(request):
    if request.method == 'POST':
        data = json.loads(request.body)
        email    = data.get('email')
        password = data.get('password')
        name     = data.get('name', '')

        if User.objects.filter(username=email).exists():
            return JsonResponse({'error': 'البريد مسجل مسبقاً'}, status=400)

        user = User.objects.create_user(
            username=email,
            email=email,
            password=password,
            first_name=name
        )
        return JsonResponse({'success': True, 'name': user.first_name})

    return JsonResponse({'error': 'طلب غير صحيح'}, status=405)

# ===== تسجيل الدخول =====
@csrf_exempt
def login_api(request):
    if request.method == 'POST':
        data     = json.loads(request.body)
        email    = data.get('email')
        password = data.get('password')

        user = authenticate(request, username=email, password=password)
        if user:
            login(request, user)
            return JsonResponse({'success': True, 'name': user.first_name or email})
        return JsonResponse({'error': 'البريد أو كلمة المرور غلط'}, status=401)

    return JsonResponse({'error': 'طلب غير صحيح'}, status=405)

# ===== تسجيل الخروج =====
@csrf_exempt
def logout_api(request):
    logout(request)
    return JsonResponse({'success': True})
from django.shortcuts import render

def index(request):
    return render(request, 'index.html')

def books_page(request):
    return render(request, 'books.html')

def login_page(request):
    return render(request, 'login.html')

def about_page(request):
    return render(request, 'about.html')