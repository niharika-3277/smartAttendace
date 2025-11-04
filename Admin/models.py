from django.db import models
from django.contrib.auth.models import User
import random

    
class OTP(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE)
    code = models.CharField(max_length=6)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.user.email} - {self.code}"

    @staticmethod
    def generate_otp():
        return str(random.randint(100000, 999999))
    
# class Student(models.Model):
#     name = models.CharField(max_length=30)
#     student_id = models.CharField(max_length=20, unique=True)
#     email = models.CharField(max_length=100,unique=True)
#     password = models.CharField(max_length=128)
#     phone_no = models.CharField(max_length=20, unique=True)
#     course = models.CharField(max_length=50)

#     def __str__(self):
#         return f"{self.name} {self.student_id} {self.email} {self.password} {self.phone_no} {self.course}"
class StudentProfile(models.Model):
    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name="profile")
    student_id = models.CharField(max_length=20, unique=True)
    phone_no = models.CharField(max_length=20, unique=True)
    course = models.CharField(max_length=50)
    joining_date = models.DateField()  # 🆕 Added
    ending_date = models.DateField()   # 🆕 Added

    def __str__(self):
        return f"{self.user.username} ({self.student_id}) ({self.joining_date} - {self.ending_date})"

class Attendance(models.Model):
    name = models.CharField(max_length=100)
    email = models.EmailField()
    student_id = models.CharField(max_length=20)
    course = models.CharField(max_length=50)
    clock_in = models.DateTimeField(null=True, blank=True)
    clock_out = models.DateTimeField(null=True, blank=True)
    date = models.DateField(null=True, blank=True)

    def __str__(self):
        return f"{self.name} ({self.date})"