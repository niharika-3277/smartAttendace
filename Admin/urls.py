# from django.urls import path
# from . import views

# urlpatterns = [
#     path('hello-world/', views.hello_world, name='hello_world'),
#     path('register/', views.RegisterView.as_view({'get': 'list', 'post': 'create'}), name='register'),
#     path('login/', views.LoginView.as_view(), name='login'),
# ]

# from django.urls import path
# from .views import LoginView, SendOTPView, VerifyOTPView, AddStudentsView


# urlpatterns = [
#     path('login/', LoginView.as_view(), name='login'),
#     path('send-otp/', SendOTPView.as_view(), name='send_otp'),  # New endpoint for sending OTP  
#     path('verify-otp/', VerifyOTPView.as_view(), name='verify_otp'),  # New endpoint for verifying OTP
#     path(
#             'add-student/<int:pk>/', 
#             AddStudentsView.as_view({'get': 'list', 'post': 'create'}), 
#             name='add_student'
#         ),
# ]


from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import LoginView, SendOTPView, VerifyOTPView, AddStudentsView, CurrentStudentProfile,RecordAttendance,AttendanceList,ProfileView,UpdateProfileView,ChangePasswordView

# Create a router for the ViewSet
router = DefaultRouter()
router.register(r'add-student', AddStudentsView, basename='add_student')

urlpatterns = [
    # APIViews
    path('login/', LoginView.as_view(), name='login'),
    path('send-otp/', SendOTPView.as_view(), name='send_otp'),
    path('verify-otp/', VerifyOTPView.as_view(), name='verify_otp'),
    path('student-profile/me/', CurrentStudentProfile.as_view(), name='current_student_profile'),
    path("record-attendance/", RecordAttendance.as_view(), name="record-attendance"),  # POST
    path("attendance/", AttendanceList.as_view(), name="attendance-list"), 
    path("profile/", ProfileView.as_view(), name="profile"),
    path("profile/update/", UpdateProfileView.as_view(), name="update-profile"),
    path("profile/change-password/", ChangePasswordView.as_view(), name="change-password"),

    # path("attendancee/",StudentAttendanceList.as_view(),name="attendance-listt"),
    # Include router URLs for AddStudentsView
    path('', include(router.urls)),
]
