
from django.utils import timezone
from rest_framework import serializers

from .models import PoojaBooking


ALLOWED_POOJA_SERVICES = [
    "Gruhapravesham",
    "Ganapathi Homam",
    "Satyanarayana Pooja",
    "Namakaranam",
    "Navagraha Shanti",
    "Ayushya Homam",
    "Sarpa Shanti",
    "Rudra Abhishekam",
    "Vrathams",
    "Vastu Homam and Pooja",
    "Astrology",
    "Mrityunjaya Homam",
]


class PoojaBookingSerializer(serializers.ModelSerializer):

    class Meta:
        model = PoojaBooking

        fields = [
            'id',
            'booking_id',
            'customer_name',
            'customer_phone',
            'customer_email',
            'pooja_service',
            'pooja_date',
            'pooja_time',
            'customer_address',
            'requirements',
            'status',
            'created_at',
            'updated_at',
        ]

        read_only_fields = [
            'id',
            'booking_id',
            'status',
            'created_at',
            'updated_at',
        ]

    def validate_customer_name(self, value):
        name = value.strip()

        if not name:
            raise serializers.ValidationError(
                "Customer name is required."
            )

        return name

    def validate_customer_phone(self, value):
        phone = value.strip()

        if not phone.isdigit() or len(phone) != 10:
            raise serializers.ValidationError(
                "Enter a valid 10-digit mobile number."
            )

        return phone

    def validate_pooja_service(self, value):
        service = value.strip()

        if service not in ALLOWED_POOJA_SERVICES:
            raise serializers.ValidationError(
                "Please select a valid pooja service."
            )

        return service

    def validate_pooja_date(self, value):
        if value < timezone.localdate():
            raise serializers.ValidationError(
                "Past date bookings are not allowed."
            )

        return value

    def validate_customer_address(self, value):
        address = value.strip()

        if not address:
            raise serializers.ValidationError(
                "Customer address is required."
            )

        return address
