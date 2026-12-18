
from rest_framework import generics, status
from rest_framework.permissions import IsAdminUser, IsAuthenticated
from rest_framework.response import Response
from rest_framework.views import APIView

from .models import PoojaBooking
from .serializers import PoojaBookingSerializer


# 1. Create Booking - Logged-in Customers Only
class PoojaBookingCreateView(generics.CreateAPIView):
    queryset = PoojaBooking.objects.all()
    serializer_class = PoojaBookingSerializer
    permission_classes = [IsAuthenticated]

    def perform_create(self, serializer):
        serializer.save(customer=self.request.user)


# 2. List All Bookings - Admin Only
class PoojaBookingListView(generics.ListAPIView):
    queryset = PoojaBooking.objects.all().order_by('-created_at')
    serializer_class = PoojaBookingSerializer
    permission_classes = [IsAdminUser]


# 3. Update Booking Status - Admin Only
class PoojaBookingStatusUpdateView(APIView):
    permission_classes = [IsAdminUser]

    def patch(self, request, booking_id):
        try:
            booking = PoojaBooking.objects.get(
                booking_id=booking_id
            )
        except PoojaBooking.DoesNotExist:
            return Response(
                {"error": "Booking not found"},
                status=status.HTTP_404_NOT_FOUND
            )

        new_status = request.data.get('status')

        valid_statuses = [
            'pending',
            'confirmed',
            'rejected',
            'completed',
            'cancelled'
        ]

        if new_status not in valid_statuses:
            return Response(
                {"error": "Invalid booking status"},
                status=status.HTTP_400_BAD_REQUEST
            )

        booking.status = new_status
        booking.save()

        return Response({
            "message": "Booking status updated successfully",
            "booking_id": str(booking.booking_id),
            "status": booking.status,
        }, status=status.HTTP_200_OK)


# 4. Get Booking Details - Own Booking Only
class PoojaBookingDetailView(generics.RetrieveAPIView):
    serializer_class = PoojaBookingSerializer
    permission_classes = [IsAuthenticated]
    lookup_field = 'booking_id'

    def get_queryset(self):
        return PoojaBooking.objects.filter(
            customer=self.request.user
        )

    def retrieve(self, request, *args, **kwargs):
        booking = self.get_object()

        return Response({
            "booking_id": str(booking.booking_id),
            "pooja_service": booking.pooja_service,
            "pooja_date": booking.pooja_date,
            "pooja_time": booking.pooja_time,
            "status": booking.status,
            "created_at": booking.created_at,
        })


# 5. Edit Booking - Admin Only
class PoojaBookingUpdateView(generics.UpdateAPIView):
    queryset = PoojaBooking.objects.all()
    serializer_class = PoojaBookingSerializer
    permission_classes = [IsAdminUser]
    lookup_field = 'booking_id'
    http_method_names = ['put', 'patch', 'head', 'options']


# 6. Cancel Booking - Admin Only
class PoojaBookingCancelView(APIView):
    permission_classes = [IsAdminUser]

    def patch(self, request, booking_id):
        try:
            booking = PoojaBooking.objects.get(
                booking_id=booking_id
            )
        except PoojaBooking.DoesNotExist:
            return Response(
                {"error": "Booking not found"},
                status=status.HTTP_404_NOT_FOUND
            )

        if booking.status in ['completed', 'cancelled']:
            return Response(
                {"error": "This booking cannot be cancelled"},
                status=status.HTTP_400_BAD_REQUEST
            )

        booking.status = 'cancelled'
        booking.save()

        return Response({
            "message": "Booking cancelled successfully",
            "booking_id": str(booking.booking_id),
            "status": booking.status,
        }, status=status.HTTP_200_OK)


# 7. Customer Booking History - Logged-in Customer Only
class CustomerBookingHistoryView(generics.ListAPIView):
    serializer_class = PoojaBookingSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return PoojaBooking.objects.filter(
            customer=self.request.user
        ).order_by('-created_at')
