from django.shortcuts import render, redirect
from django.contrib.auth import login, authenticate, logout
from django.contrib import messages
from django.contrib.auth.models import User
from .models import Product

def home_view(request):
    
    products = Product.objects.all()[:4] 
    return render(request, 'home_auth/home.html', {'products': products})


def signup_view(request):
    if request.method == 'POST':
        username = request.POST.get('username', '').strip()
        email = request.POST.get('email', '').strip()
        password = request.POST.get('password', '')


        if not username or not email or not password:
            messages.error(request, "All fields are required.")
            return render(request, 'home_auth/signup.html')

        if User.objects.filter(username=username).exists():
            messages.error(request, "The username is already taken.")
            return render(request, 'home_auth/signup.html')

        if User.objects.filter(email=email).exists():
            messages.error(request, "The email is already registered.")
            return render(request, 'home_auth/signup.html')

    
        user = User.objects.create_user(username=username, email=email, password=password)
        user.save()
        
        login(request, user)
        messages.success(request, "The account has been created successfully.")
        return redirect('home')

    return render(request, 'home_auth/signup.html')


def login_view(request):
    if request.method == 'POST':
        username = request.POST.get('username', '').strip()
        password = request.POST.get('password', '')

        user = authenticate(request, username=username, password=password)
        if user is not None:
            login(request, user)
            messages.success(request, "logged in successfully.")
            return redirect('home')
        else:
            messages.error(request, "Invalid username or password.")
            return render(request, 'home_auth/login.html')

    return render(request, 'home_auth/login.html')

# 4. تسجيل الخروج
def logout_view(request):
    logout(request)
    messages.success(request, "You have been logged out successfully.")
    return redirect('home')