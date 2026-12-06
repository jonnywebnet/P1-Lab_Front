from django.contrib import admin
from django.urls import path
from partners.views import Directory

urlpatterns = [path('admin/', admin.site.urls), path('api/partners/', Directory.as_view())]
