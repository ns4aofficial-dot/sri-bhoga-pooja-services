
from django.utils import timezone
from rest_framework import serializers

from .models import PoojaBooking


# Approved pooja services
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


# Gruhapravesham package details
GRUHAPRAVESHAM_PACKAGES = {
    "Gruhapravesham - Basic Package - Rs.25000": {
        "name": "Basic Package",
        "price": 25000,
    },

    "Gruhapravesham - Basic Package with Satyanarayana Pooja - Rs.30000": {
        "name": "Basic Package with Satyanarayana Pooja",
        "price": 30000,
    },

    "Gruhapravesham - Premium Package - Rs.60000": {
        "name": "Premium Package",
        "price": 60000,
    },

    "Gruhapravesham - Grand Package - Rs.100000": {
        "name": "Grand Package",
        "price": 100000,
    },
}


class PoojaBookingSerializer(serializers.ModelSerializer):

    class Meta:
        model = PoojaBooking

        fields = [
            "id",
            "booking_id",
            "customer",
            "customer_name",
            "customer_phone",
            "customer_email",
            "pooja_service",
            "package_name",
            "package_price",
            "pooja_date",
            "pooja_time",
            "customer_address",
            "requirements",
            "status",
            "created_at",
            "updated_at",
        ]

        read_only_fields = [
            "id",
            "booking_id",
            "customer",
            "status",
            "created_at",
            "updated_at",
        ]

    def to_internal_value(self, data):

        data = data.copy()

        selected_service = str(
            data.get("pooja_service", "")
        ).strip()

        # Handle Gruhapravesham package selection
        if selected_service in GRUHAPRAVESHAM_PACKAGES:

            package = GRUHAPRAVESHAM_PACKAGES[
                selected_service
            ]

            data["pooja_service"] = "Gruhapravesham"
            data["package_name"] = package["name"]
            data["package_price"] = package["price"]

        else:
            data["package_name"] = None
            data["package_price"] = None

        return super().to_internal_value(data)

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
