
from django.contrib.auth import authenticate
from rest_framework import generics, status
from rest_framework.authentication import TokenAuthentication
from rest_framework.authtoken.models import Token
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework.response import Response
from rest_framework.views import APIView

from .serializers import CustomerRegistrationSerializer


class CustomerRegistrationView(generics.CreateAPIView):
    serializer_class = CustomerRegistrationSerializer
    permission_classes = [AllowAny]

    def create(self, request, *args, **kwargs):
        try:
            return super().create(request, *args, **kwargs)

        except Exception:
            import traceback

            print("========== REGISTRATION ERROR ==========")
            traceback.print_exc()
            print("========================================")

            return Response(
                {
                    "error": "Registration failed. Please check server logs."
                },
                status=status.HTTP_500_INTERNAL_SERVER_ERROR
            )


class CustomerLoginView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        phone = request.data.get("phone", "").strip()
        password = request.data.get("password", "")

        if not phone or not password:
            return Response(
                {"error": "Phone number and password are required."},
                status=status.HTTP_400_BAD_REQUEST
            )

        customer = authenticate(
            request,
            username=phone,
            password=password
        )

        if customer is None or not customer.is_active:
            return Response(
                {"error": "Invalid phone number or password."},
                status=status.HTTP_400_BAD_REQUEST
            )

        token, created = Token.objects.get_or_create(user=customer)

        return Response({
            "message": "Login successful.",
            "token": token.key,
            "customer": {
                "id": customer.id,
                "name": customer.first_name,
                "phone": customer.username,
                "email": customer.email,
            }
        })


class CustomerProfileView(APIView):
    authentication_classes = [TokenAuthentication]
    permission_classes = [IsAuthenticated]

    def get(self, request):
        customer = request.user

        return Response({
            "id": customer.id,
            "name": customer.first_name,
            "phone": customer.username,
            "email": customer.email,
        })


class CustomerLogoutView(APIView):
    authentication_classes = [TokenAuthentication]
    permission_classes = [IsAuthenticated]

    def post(self, request):
        Token.objects.filter(user=request.user).delete()

        return Response({
            "message": "Logout successful."
        })
