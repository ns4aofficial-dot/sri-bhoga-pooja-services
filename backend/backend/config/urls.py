
from django.contrib import admin
from django.urls import path, include

urlpatterns = [
    path('admin/', admin.site.urls),

    # Pooja Booking APIs
    path('api/bookings/', include('bookings.urls')),

    # Customer Registration and Login APIs
    path('api/users/', include('users.urls')),
]
