from django.contrib import admin
from Admin.models import OTP,StudentProfile,Attendance

# Register your models here.
admin.site.register(OTP),
class StudentProfileAdmin(admin.ModelAdmin):
    list_display = ('user', 'student_id', 'phone_no', 'course')

admin.site.register(StudentProfile, StudentProfileAdmin)
admin.site.register(Attendance)
