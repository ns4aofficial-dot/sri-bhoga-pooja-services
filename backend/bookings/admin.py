
from django.contrib import admin
from .models import PoojaBooking


@admin.register(PoojaBooking)
class PoojaBookingAdmin(admin.ModelAdmin):

    list_display = (
        'booking_id',
        'customer_name',
        'customer_phone',
        'pooja_service',
        'pooja_date',
        'pooja_time',
        'status',
        'created_at',
    )

    list_filter = (
        'status',
        'pooja_service',
        'pooja_date',
        'created_at',
    )

    search_fields = (
        'customer_name',
        'customer_phone',
        'customer_email',
        'booking_id',
    )

    readonly_fields = (
        'booking_id',
        'created_at',
        'updated_at',
    )

    ordering = ('-created_at',)

    list_per_page = 20

    date_hierarchy = 'pooja_date'

    list_select_related = False

    fieldsets = (
        ('Booking Information', {
            'fields': (
                'booking_id',
                'customer_name',
                'customer_phone',
                'customer_email',
            )
        }),

        ('Pooja Details', {
            'fields': (
                'pooja_service',
                'pooja_date',
                'pooja_time',
                'customer_address',
                'requirements',
            )
        }),

        ('Booking Status', {
            'fields': (
                'status',
            )
        }),

        ('System Information', {
            'fields': (
                'created_at',
                'updated_at',
            )
        }),
    )
