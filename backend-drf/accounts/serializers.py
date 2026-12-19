from rest_framework import serializers
from django.contrib.auth.models import User


class UserSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only = True,min_length = 8,style ={'input_type':'password'})
    class Meta:
        model = User
        fields = ['username','email','password']
    
    def validate_email(self, email_value):

        if User.objects.filter(email=email_value).exists():
            raise serializers.ValidationError("Email already exists.")

        return email_value
        
    def create(self,validated_data):
        # User.objects.create() = save the password in plain text
        # User.objects.create_user() = automatically hash the password
        user = User.objects.create_user(
            validated_data['username'],
            validated_data['email'],
            validated_data['password'],
        )
        # user = User.objects.create_user(**validated_data)
        return user