# from rest_framework import serializers
# from .models import Register
# from django.contrib.auth.models import User
# from django.contrib.auth.hashers import make_password,check_password

# class RegisterSerializer(serializers.ModelSerializer):
#     confirm_password = serializers.CharField(write_only=True)


#     class Meta:
#         model = Register
#         fields = ('id', 'username','email' ,'password', 'confirm_password')
#         extra_kwargs = {
#         'password': {'write_only': True, 'min_length':4 }
#         }


#     def validate_email(self, value):
#         user_id = self.instance.id if self.instance else None
#         if Register.objects.filter(email=value).exclude(id=user_id).exists():
#             raise serializers.ValidationError("A user with that email already exists.")
        
#         return value


#     def validate(self, data):
#         if data['password'] != data['confirm_password']:
#             raise serializers.ValidationError({
#             'password': 'Passwords do not match.'
#             })
#         return data


#     def create(self, validated_data):
#         validated_data.pop('confirm_password')
#         password = validated_data.pop('password')
#         validated_data['password'] = make_password(password) # hash password
#         return User.objects.create(**validated_data)
    
# # class LoginSerializer(serializers.ModelSerializer):
# #     class Meta:
# #         model = Login
# #         fields = ('id', 'email', 'password')
# #         extra_kwargs = {
# #         'password': {'write_only': True, 'min_length':4 }
# #         }

# #     def validate_email(self, value):
# #         user_id = self.instance.id if self.instance else None
# #         if Login.objects.filter(email=value).exclude(id=user_id).exists():
# #             raise serializers.ValidationError("A user with that email already exists.")
        
# #         return value    
# #     def create(self, validated_data):
# #         return Login.objects.create(**validated_data)   


# class LoginSerializer(serializers.Serializer):
#     email = serializers.EmailField()
#     password = serializers.CharField(write_only=True)

#     def validate(self, data):
#         email = data.get('email')
#         password = data.get('password')

#         try:
#             user = Register.objects.get(email=email)
#         except Register.DoesNotExist:
#             raise serializers.ValidationError("User with this email does not exist")

#         if not check_password(password, user.password):
#             raise serializers.ValidationError("Incorrect password")

#         data['user'] = user
#         return data
# users/serializers.py
from rest_framework import serializers
from django.contrib.auth import authenticate, get_user_model
from .models import StudentProfile,Attendance
from django.contrib.auth.hashers import make_password
import re


User = get_user_model()

class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ('id', 'email')   # only return id and email


class LoginSerializer(serializers.Serializer):
    email = serializers.EmailField()
    password = serializers.CharField(write_only=True)

    def validate(self, attrs):
        email = attrs.get("email")
        password = attrs.get("password")

        try:
            user_obj = User.objects.get(email=email)
        except User.DoesNotExist:
            raise serializers.ValidationError("Invalid email or password")

        user = authenticate(username=user_obj.username, password=password)
        if not user:
            raise serializers.ValidationError("Invalid email or password")

        if not user.is_active:
            raise serializers.ValidationError("User account is disabled")

        attrs["user"] = user
        return attrs
    
class AddStudentSerializer(serializers.ModelSerializer):
    confirm_password = serializers.CharField(write_only=True, required=False, allow_blank=True)
    student_id = serializers.CharField(write_only=True)
    phone_no = serializers.CharField(write_only=True)
    course = serializers.CharField(write_only=True)
    password = serializers.CharField(write_only=True, required=False, min_length=4)
    joining_date = serializers.DateField(write_only=True,)
    ending_date = serializers.DateField(write_only=True,)

    class Meta:
        model = User
        fields = ('id', 'username', 'email', 'password', 'confirm_password',
                  'student_id', 'phone_no', 'course','joining_date', 'ending_date')
        extra_kwargs = {
            'password': {'write_only': True, 'min_length': 8},
        }

    # ✅ Validate uniqueness of email
    def validate_email(self, value):
        user_id = self.instance.id if self.instance else None
        if User.objects.filter(email=value).exclude(id=user_id).exists():
            raise serializers.ValidationError("Email already exists")
        return value

    # ✅ Validate uniqueness of username
    def validate_username(self, value):
        user_id = self.instance.id if self.instance else None
        if User.objects.filter(username=value).exclude(id=user_id).exists():
            raise serializers.ValidationError("Username already exists")
        return value

    # ✅ Validate uniqueness of student_id
    def validate_student_id(self, value):
        user_id = self.instance.id if self.instance else None
        if StudentProfile.objects.filter(student_id=value).exclude(user_id=user_id).exists():
            raise serializers.ValidationError("Student ID already exists")
        return value

    # ✅ Validate uniqueness of phone_no
    def validate_phone_no(self, value):
        user_id = self.instance.id if self.instance else None
        if StudentProfile.objects.filter(phone_no=value).exclude(user_id=user_id).exists():
            raise serializers.ValidationError("Phone number already exists")
        return value
    
    
    def validate(self, data):
        password = data.get('password')
        confirm_password = data.get('confirm_password')

        # Only validate passwords if they are provided
        if password or confirm_password:  # Only check if any is non-empty
            if password != confirm_password:
                raise serializers.ValidationError({"password": "Passwords do not match."})
            # ✅ Check password strength
            if len(password) < 8:
                raise serializers.ValidationError({"password": "Password must be at least 8 characters long."})
            if not re.search(r'[A-Z]', password):
                raise serializers.ValidationError({"password": "Password must contain at least one uppercase letter."})
            if not re.search(r'[a-z]', password):
                raise serializers.ValidationError({"password": "Password must contain at least one lowercase letter."})
            if not re.search(r'\d', password):
                raise serializers.ValidationError({"password": "Password must contain at least one number."})
            if not re.search(r'[@$!%*?&]', password):
                raise serializers.ValidationError({"password": "Password must contain at least one special character (@, $, !, %, *, ?, &)."})


        return data

    def to_representation(self, instance):
        """Customize API output"""
        data = super().to_representation(instance)
        if hasattr(instance, "profile"):
            data["student_id"] = instance.profile.student_id
            data["phone_no"] = instance.profile.phone_no
            data["course"] = instance.profile.course
            data["joining_date"] = instance.profile.joining_date
            data["ending_date"] = instance.profile.ending_date
        return data
    #before joining and ending date addition😬😬😬😬😬😁😁😁😁😁😁😁😁
    # def create(self, validated_data):
    #     student_id = validated_data.pop('student_id')
    #     phone_no = validated_data.pop('phone_no')
    #     course = validated_data.pop('course')
    #     validated_data.pop('confirm_password')

    #     # Create User
    #     user = User.objects.create(
    #         username=validated_data["username"],
    #         email=validated_data["email"],
    #         password=make_password(validated_data["password"])
    #     )

    #     # Create Student Profile
    #     StudentProfile.objects.create(
    #         user=user,
    #         student_id=student_id,
    #         phone_no=phone_no,
    #         course=course
    #     )
    #     return user
    def create(self, validated_data):
        student_id = validated_data.pop('student_id')
        phone_no = validated_data.pop('phone_no')
        course = validated_data.pop('course')
        joining_date = validated_data.pop('joining_date', None)
        ending_date = validated_data.pop('ending_date', None)
        validated_data.pop('confirm_password')

        user = User.objects.create(
            username=validated_data["username"],
            email=validated_data["email"],
            password=make_password(validated_data["password"])
        )

        StudentProfile.objects.create(
            user=user,
            student_id=student_id,
            phone_no=phone_no,
            course=course,
            joining_date=joining_date,
            ending_date=ending_date
        )
        return user
    #before joining and ending date addition😬😬😬😬😬😁😁😁😁😁😁😁😁😁
    # def update(self, instance, validated_data):
    #     # Pop profile-related fields
    #     student_id = validated_data.pop('student_id', None)
    #     phone_no = validated_data.pop('phone_no', None)
    #     course = validated_data.pop('course', None)
    #     validated_data.pop('confirm_password', None)

    #     # Update user fields
    #     password = validated_data.pop('password', None)
    #     for attr, value in validated_data.items():
    #         setattr(instance, attr, value)
    #     if password:
    #         instance.password = make_password(password)
    #     instance.save()

    #     # Update profile fields
    #     profile = instance.profile
    #     if student_id is not None:
    #         profile.student_id = student_id
    #     if phone_no is not None:
    #         profile.phone_no = phone_no
    #     if course is not None:
    #         profile.course = course
    #     profile.save()

    #     return instance
    def update(self, instance, validated_data):
        student_id = validated_data.pop('student_id', None)
        phone_no = validated_data.pop('phone_no', None)
        course = validated_data.pop('course', None)
        joining_date = validated_data.pop('joining_date', None)
        ending_date = validated_data.pop('ending_date', None)
        validated_data.pop('confirm_password', None)

        password = validated_data.pop('password', None)
        for attr, value in validated_data.items():
            setattr(instance, attr, value)
        if password:
            instance.password = make_password(password)
        instance.save()

        profile = instance.profile
        if student_id is not None:
            profile.student_id = student_id
        if phone_no is not None:
            profile.phone_no = phone_no
        if course is not None:
            profile.course = course
        if joining_date is not None:
            profile.joining_date = joining_date
        if ending_date is not None:
            profile.ending_date = ending_date
        profile.save()

        return instance

    
class StudentProfileSerializer(serializers.ModelSerializer):
    username = serializers.CharField(source="user.username")
    email = serializers.EmailField(source="user.email")

    class Meta:
        model = StudentProfile
        fields = ["id", "username", "email", "student_id", "phone_no", "course"]

class AttendanceSerializer(serializers.ModelSerializer):
    class Meta:
        model = Attendance
        fields = "__all__"


# backend/Admin/serializers.py




# ✅ Profile Serializer for Admin
class AdminProfileSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ['username', 'email', 'first_name', 'last_name']


# ✅ Profile Serializer for Student
class StudentFullProfileSerializer(serializers.ModelSerializer):
    name = serializers.CharField(source="user.username")
    email = serializers.EmailField(source="user.email")

    class Meta:
        model = StudentProfile
        fields = [
            'id', 'name', 'email', 'student_id', 'phone_no',
            'course', 'joining_date', 'ending_date'
        ]


# ✅ Profile Update Serializer (Role-based editable)
class UpdateProfileSerializer(serializers.Serializer):
    username = serializers.CharField(required=False)
    email = serializers.EmailField(required=False)
    phone_no = serializers.CharField(required=False)

    def update(self, instance, validated_data):
        user = instance.user

        # For students
        user.username = validated_data.get("username", user.username)
        user.email = validated_data.get("email", user.email)
        instance.phone_no = validated_data.get("phone_no", instance.phone_no)

        user.save()
        instance.save()
        return instance


# ✅ Change Password Serializer
class ChangePasswordSerializer(serializers.Serializer):
    old_password = serializers.CharField(write_only=True)
    new_password = serializers.CharField(write_only=True)

class ChangePasswordSerializer(serializers.Serializer):
    old_password = serializers.CharField(write_only=True)
    new_password = serializers.CharField(write_only=True)

    def validate_new_password(self, value):
        """
        Validate password strength
        """
        password = value
        

        if len(password) < 8:
            raise serializers.ValidationError("new Password must be at least 8 characters long.")
        if not re.search(r'[A-Z]', password):
            raise serializers.ValidationError("new Password must contain at least one uppercase letter.")
        if not re.search(r'[a-z]', password):
            raise serializers.ValidationError("new Password must contain at least one lowercase letter.")
        if not re.search(r'\d', password):
            raise serializers.ValidationError("new Password must contain at least one number.")
        if not re.search(r'[@$!%*?&]', password):
            raise serializers.ValidationError("new Password must contain at least one special character (@, $, !, %, *, ?, &).")

        return value
    
    def validate(self, data):
        if data['old_password'] == data['new_password']:
            raise serializers.ValidationError("New password must be different from the old password.")
        return data
    def update(self, instance, validated_data):
        user = instance.user
        old_password = validated_data.get("old_password")
        new_password = validated_data.get("new_password")

        if not user.check_password(old_password):
            raise serializers.ValidationError({"old_password": "Old password is incorrect."})

        user.set_password(new_password)
        user.save()
        return instance
    



    
# class AddStudentSerializer(serializers.ModelSerializer):
#     confirm_password = serializers.CharField(write_only=True)


#     class Meta:
#         model = Student
#         fields = ('id', 'name', 'student_id', 'email', 'password', 'confirm_password','phone_no','course')
#         extra_kwargs = {
#         'password': {'write_only': True, 'min_length': 4}
#         }


#     def validate_email(self, value):
#         user_id = self.instance.id if self.instance else None
#         if Student.objects.filter(email=value).exclude(id=user_id).exists():
#             raise serializers.ValidationError("A user with that email already exists.")
#         return value
    
#     def validate_student_id(self, value):
#         user_id = self.instance.id if self.instance else None
#         if Student.objects.filter(student_id=value).exclude(id=user_id).exists():
#             raise serializers.ValidationError("A user with that student ID already exists.")
#         return value


#     def validate(self, data):
#         if data['password'] != data['confirm_password']:
#             raise serializers.ValidationError({
#             'password': 'Passwords do not match.'
#             })
#         return data


#     def create(self, validated_data):
#         validated_data.pop('confirm_password')
#         password = validated_data.pop('password')
#         validated_data['password'] = make_password(password) # hash password
#         return Student.objects.create(**validated_data)
