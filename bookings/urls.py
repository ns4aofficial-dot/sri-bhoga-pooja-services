
from django.urls import path

from .views import (
    PoojaBookingCreateView,
    PoojaBookingListView,
    PoojaBookingStatusUpdateView,
    PoojaBookingDetailView,
    PoojaBookingUpdateView,
    PoojaBookingCancelView,
    CustomerBookingHistoryView,
)

urlpatterns = [

    # Create Booking - Login Required
    path(
        'create/',
        PoojaBookingCreateView.as_view(),
        name='booking-create'
    ),

    # List All Bookings - Admin Only
    path(
        'list/',
        PoojaBookingListView.as_view(),
        name='booking-list'
    ),

    # Customer Booking History - Login Required
    path(
        'my-bookings/',
        CustomerBookingHistoryView.as_view(),
        name='my-bookings'
    ),

    # Update Booking Status - Admin Only
    path(
        'update-status/<uuid:booking_id>/',
        PoojaBookingStatusUpdateView.as_view(),
        name='booking-status-update'
    ),

    # Booking Details - Limited Public Information
    path(
        'details/<uuid:booking_id>/',
        PoojaBookingDetailView.as_view(),
        name='booking-details'
    ),

    # Edit Booking - Admin Only
    path(
        'edit/<uuid:booking_id>/',
        PoojaBookingUpdateView.as_view(),
        name='booking-edit'
    ),

    # Cancel Booking - Admin Only
    path(
        'cancel/<uuid:booking_id>/',
        PoojaBookingCancelView.as_view(),
        name='booking-cancel'
    ),
]
