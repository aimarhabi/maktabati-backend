from django.contrib import admin
from .models import Book

@admin.register(Book)
class BookAdmin(admin.ModelAdmin):
    list_display  = ('title', 'author', 'category', 'price', 'is_new')
    list_filter   = ('category', 'is_new')
    search_fields = ('title', 'author')