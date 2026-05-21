from django.conf import settings
from django.conf.urls.static import static
from django.contrib import admin
from django.urls import path
from store.views import books_api, register_api, login_api, logout_api
from store.views import index, books_page, login_page, about_page

urlpatterns = [
    path('admin/', admin.site.urls),
    path('', index),
    path('books/', books_page),
    path('login/', login_page),
    path('about/', about_page),
    path('api/books/', books_api),
    path('api/register/', register_api),
    path('api/login/', login_api),
    path('api/logout/', logout_api),
]
urlpatterns += static(settings.STATIC_URL, document_root=settings.STATIC_ROOT)