
from django.contrib.auth.models import User
from rest_framework import serializers


class CustomerRegistrationSerializer(serializers.ModelSerializer):

    phone = serializers.CharField(write_only=True)
    password = serializers.CharField(
        write_only=True,
        min_length=8,
        trim_whitespace=False
    )

    class Meta:
        model = User
        fields = [
            'id',
            'first_name',
            'email',
            'phone',
            'password',
        ]
        read_only_fields = ['id']

    def validate_first_name(self, value):
        value = value.strip()

        if not value:
            raise serializers.ValidationError("Name is required.")

        return value

    def validate_phone(self, value):
        value = value.strip()

        if not value.isdigit() or len(value) != 10:
            raise serializers.ValidationError(
                "Enter a valid 10-digit mobile number."
            )

        if User.objects.filter(username=value).exists():
            raise serializers.ValidationError(
                "This mobile number is already registered."
            )

        return value

    def create(self, validated_data):
        phone = validated_data.pop('phone')
        password = validated_data.pop('password')

        customer = User.objects.create_user(
            username=phone,
            password=password,
            **validated_data
        )

        return customer
