
from django.db import models
from django.conf import settings
import uuid


class PoojaBooking(models.Model):

    STATUS_CHOICES = [
        ('pending', 'Pending'),
        ('confirmed', 'Confirmed'),
        ('rejected', 'Rejected'),
        ('completed', 'Completed'),
        ('cancelled', 'Cancelled'),
    ]

    booking_id = models.UUIDField(
        default=uuid.uuid4,
        editable=False,
        unique=True
    )

    # Link booking to registered customer
    customer = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name='pooja_bookings'
    )

    customer_name = models.CharField(max_length=150)
    customer_phone = models.CharField(max_length=15)
    customer_email = models.EmailField(
        blank=True,
        null=True
    )

    # Main pooja service
    pooja_service = models.CharField(max_length=150)

    # Optional package details
    package_name = models.CharField(
        max_length=200,
        blank=True,
        null=True
    )

    package_price = models.PositiveIntegerField(
        blank=True,
        null=True
    )

    pooja_date = models.DateField()
    pooja_time = models.TimeField(
        blank=True,
        null=True
    )

    customer_address = models.TextField()
    requirements = models.TextField(
        blank=True,
        null=True
    )

    status = models.CharField(
        max_length=20,
        choices=STATUS_CHOICES,
        default='pending'
    )

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return (
            f"{self.customer_name} - "
            f"{self.pooja_service} - "
            f"{self.booking_id}"
        )
