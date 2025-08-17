from django.contrib import admin
from django.urls import path
from shortener import views

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/shorten/', views.create_short_url, name='shorten'),
    path('<str:code>', views.redirect_url, name='redirect'),
]
