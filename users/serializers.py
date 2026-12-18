from django.contrib.auth.models import User
from rest_framework import serializers


class CustomerRegistrationSerializer(serializers.ModelSerializer):

    phone = serializers.CharField(max_length=15, write_only=True)
    password = serializers.CharField(
        write_only=True,
        required=True,
        min_length=6
    )

    class Meta:
        model = User
        fields = [
            "id",
            "first_name",
            "email",
            "phone",
            "password"
        ]
        read_only_fields = ["id"]

    def validate_phone(self, value):
        value = value.strip()

        if User.objects.filter(username=value).exists():
            raise serializers.ValidationError(
                "This phone number is already registered."
            )

        return value

    def create(self, validated_data):
        password = validated_data.pop("password")
        phone = validated_data.pop("phone")

        user = User.objects.create_user(
            username=phone,
            password=password,
            first_name=validated_data.get("first_name", ""),
            email=validated_data.get("email", "")
        )

        return user


class CustomerLoginSerializer(serializers.Serializer):

    phone = serializers.CharField(max_length=15)
    password = serializers.CharField(write_only=True)