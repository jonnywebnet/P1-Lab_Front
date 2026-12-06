from django.contrib import admin
from .models import Listing

@admin.register(Listing)
class ListingAdmin(admin.ModelAdmin):
    list_display = ('name','city','category','approved','sponsored','created')
    list_filter = ('approved','city','category','sponsored')
    search_fields = ('name','email')
