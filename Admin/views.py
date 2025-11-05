# from django.shortcuts import render
# from rest_framework.decorators import APIView, api_view
# from rest_framework.response import Response
# from rest_framework import viewsets
# from .models import Register
# from .serializers import  RegisterSerializer,LoginSerializer
# from rest_framework.permissions import AllowAny
# from rest_framework_simplejwt.tokens import RefreshToken
# from rest_framework import status
# from django.contrib.auth.models import User



# @api_view(['GET'])
# def hello_world(request):
#     return Response({'message': 'Hello, world!'})

# class RegisterView(viewsets.ModelViewSet):
#     queryset = User.objects.all()
#     serializer_class = RegisterSerializer
#     permission_classes = [AllowAny]  # Allow unrestricted access

# class LoginView(APIView):
#     def post(self, request):
#         serializer = LoginSerializer(data=request.data)
#         if serializer.is_valid():
#             user = serializer.validated_data['user']

#             # Generate JWT token
#             refresh = RefreshToken.for_user(user)
#             return Response({
#                 'refresh': str(refresh),
#                 'access': str(refresh.access_token),
#                 'username': user.username,
#                 'email': user.email
#             })
#         return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)    
# users/views.py




# from rest_framework.views import APIView
# from rest_framework.response import Response
# from rest_framework import status
# from rest_framework.permissions import AllowAny
# from rest_framework_simplejwt.tokens import RefreshToken
# from .serializers import LoginSerializer, UserSerializer
# from django.core.mail import send_mail
# from .models import OTP
# from django.contrib.auth.models import User

# class LoginView(APIView):
#     permission_classes = [AllowAny]

#     def post(self, request):
#         serializer = LoginSerializer(data=request.data)
#         if serializer.is_valid():
#             user = serializer.validated_data["user"]
#             refresh = RefreshToken.for_user(user)

#             return Response({
#                 "user": UserSerializer(user).data,
#                 "access": str(refresh.access_token),
#                 "refresh": str(refresh)
#             }, status=status.HTTP_200_OK)

#         return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
    

# class SendOTPView(APIView):
#     permission_classes = [AllowAny]

#     def post(self, request):
#         email = request.data.get("email", "").strip()
#         print("Received email:", email)  # Debug

#         try:
#             user = User.objects.get(email=email)
#             print("Found user:", user)
#         except User.DoesNotExist:
#             print("User not found")
#             return Response({"error": "User not found"}, status=404)

#         # Generate & save OTP
#         otp_code = OTP.generate_otp() # Assuming this method exists in your OTP model
#         OTP.objects.create(user=user, code=otp_code)

#         # Send emailp
#         send_mail(
#             "Your OTP  Code",
#             f"Your OTP is {otp_code}",
#             "niharikapalepu45@gmail.com",  # from email
#             [email],
#             fail_silently=False,
#         )

#         return Response({"message": "OTP sent successfully"})


# class VerifyOTPView(APIView):
#     permission_classes = [AllowAny]

#     def post(self, request):
#         email = request.data.get("email")
#         otp_code = request.data.get("otp")

#         try:
#             user = User.objects.get(email=email)
#             otp = OTP.objects.filter(user=user, code=otp_code).latest("created_at")
#         except (User.DoesNotExist, OTP.DoesNotExist):
#             return Response({"error": "Invalid OTP"}, status=400)

#         # If OTP matches, issue JWT
#         refresh = RefreshToken.for_user(user)
#         return Response({
#             "user": UserSerializer(user).data,
#             "access": str(refresh.access_token),
#             "refresh": str(refresh)
#         })

from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from rest_framework.permissions import AllowAny
from rest_framework_simplejwt.tokens import RefreshToken
from .serializers import LoginSerializer, UserSerializer,AddStudentSerializer,StudentProfileSerializer,AttendanceSerializer,AdminProfileSerializer,StudentFullProfileSerializer,UpdateProfileSerializer,ChangePasswordSerializer
from django.core.mail import send_mail
from .models import OTP
from django.contrib.auth.models import User
from datetime import timedelta
from django.utils.timezone import now
from rest_framework import viewsets
from rest_framework.permissions import IsAuthenticated  
from .models import StudentProfile,Attendance
from rest_framework.generics import ListAPIView
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from django.utils.timezone import now, make_aware
from datetime import datetime, timedelta
from dateutil import parser
from .models import Attendance
from math import radians, sin, cos, sqrt, atan2
from rest_framework.response import Response
from rest_framework import permissions


class LoginView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        serializer = LoginSerializer(data=request.data)
        if serializer.is_valid():
            user = serializer.validated_data["user"]
            refresh = RefreshToken.for_user(user)

            # ✅ Determine role
            if user.is_superuser or user.is_staff:
                role = "admin"
            else:
                role = "student"
                
            return Response({
                "user": UserSerializer(user).data,
                "access": str(refresh.access_token),
                "refresh": str(refresh),
                "role": "admin" if user.is_superuser or user.is_staff else "student"
            }, status=status.HTTP_200_OK)

        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST,)
    

class SendOTPView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        email = request.data.get("email", "").strip()
        password = request.data.get("password", "").strip()

        if not email or not password:
            return Response({"error": "Email and password required"}, status=400)

        # ✅ Find user by email and check password
        try:
            user = User.objects.get(email=email)
            if not user.check_password(password):
                return Response({"error": "Invalid email or password"}, status=400)
        except User.DoesNotExist:
            return Response({"error": "Invalid email or password"}, status=400)

        # Generate & save OTP
        otp_code = OTP.generate_otp()
        OTP.objects.create(user=user, code=otp_code)

        # Send email
        send_mail(
            "Your OTP Code",
            f"Your OTP is {otp_code}",
            "niharikapalepu45@gmail.com",
            [email],
            fail_silently=False,
        )

        return Response({"message": "OTP sent successfully"})


class VerifyOTPView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        email = request.data.get("email")
        otp_code = request.data.get("otp")

        try:
            user = User.objects.get(email=email)
            otp = OTP.objects.filter(user=user, code=otp_code).latest("created_at")
        except (User.DoesNotExist, OTP.DoesNotExist):
            return Response({"error": "Invalid OTP"}, status=400)

        # ✅ Check OTP expiry (5 minutes)
        if otp.created_at < now() - timedelta(minutes=1):
            return Response({"error": "OTP expired"}, status=400)

        # ✅ Delete OTP after successful use
        otp.delete()

        # Issue JWT
        refresh = RefreshToken.for_user(user)
        return Response({
            "user": UserSerializer(user).data,
            "access": str(refresh.access_token),
            "refresh": str(refresh),
            "role": "admin" if user.is_superuser or user.is_staff else "student"
        })

# class AddStudentsView(viewsets.ModelViewSet):
#     queryset = Student.objects.all().order_by('-id')
#     permission_classes = [AllowAny]
#     serializer_class = AddStudentSerializer

class AddStudentsView(viewsets.ModelViewSet):
    serializer_class = AddStudentSerializer
    permission_classes = [AllowAny]

    def get_queryset(self):
        return User.objects.filter(is_superuser=False, is_staff=False).order_by("-id")
    
# Endpoint for current logged-in student
# class CurrentStudentProfile(APIView):
#     permission_classes = [IsAuthenticated]

#     def get(self, request):
#         try:
#             profile = request.user.profile
#             serializer = StudentProfileSerializer(profile)
#             return Response(serializer.data)
#         except StudentProfile.DoesNotExist:
#             return Response({"error": "Profile not found"}, status=404)
class CurrentStudentProfile(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        profile = getattr(request.user, "profile", None)  # safer access
        if not profile:
            return Response({"error": "Profile not found"}, status=status.HTTP_404_NOT_FOUND)

        serializer = StudentProfileSerializer(profile)
        return Response(serializer.data)       

#this code is before setting 5 mins expiry of qr code🥰🥰🥰🥰🥰🥰🥰🥰🥰😘😘😘😘😘
# class RecordAttendance(APIView):
#     def post(self, request):
#         student_id = request.data.get("student_id")
#         name = request.data.get("name")
#         email = request.data.get("email")
#         course = request.data.get("course")

#         today = now().date()

#         # Check if record exists for today
#         record, created = Attendance.objects.get_or_create(
#             student_id=student_id,
#             date=today,
#             defaults={
#                 "name": name,
#                 "email": email,
#                 "course": course,
#                 "clock_in": now(),
#             },
#         )

#         if not created:  
#             # If already exists and clock_out is empty, set it
#             if record.clock_out is None:
#                 record.clock_out = now()
#                 record.save()
#                 return Response({"message": "Clock Out recorded", "record": {
#                     "name": record.name,
#                     "student_id": record.student_id,
#                     "email": record.email,
#                     "course": record.course,
#                     "clock_in": record.clock_in,
#                     "clock_out": record.clock_out,
#                     "date": str(record.date),
#                 }})
#             else:
#                 return Response({"message": "Already clocked out today"}, status=status.HTTP_400_BAD_REQUEST)

#         return Response({"message": "Clock In recorded", "record": {
#             "name": record.name,
#             "student_id": record.student_id,
#             "email": record.email,
#             "course": record.course,
#             "clock_in": record.clock_in,
#             "clock_out": record.clock_out,
#             "date": str(record.date),
#         }})
                


#before gps location📍📍📍📍📍📍📍📍😍😍😍💋💋💋💋💋🤬🤬🤬🤬🤬🤬🤬😭😭😭😭😭😭😭😭😭
# class RecordAttendance(APIView):
#     def post(self, request):
#         student_id = request.data.get("student_id")
#         name = request.data.get("name")
#         email = request.data.get("email")
#         course = request.data.get("course")
#         timestamp = request.data.get("timestamp")

#         # ✅ Check for timestamp expiration (5 minutes)
#         if timestamp:
#             try:
#                 qr_time = parser.isoparse(timestamp)  # handles 'Z', ms, etc.
#                 if qr_time.tzinfo is None:
#                     qr_time = make_aware(qr_time)

#                 # Allow only within 5 minutes
#                 if now() - qr_time > timedelta(minutes=1):
#                     return Response(
#                         {"error": "⚠️ QR Code expired. Please generate a new one."},
#                         status=status.HTTP_400_BAD_REQUEST,
#                     )
#             except Exception as e:
#                 print("Timestamp parse error:", e)
#                 return Response({"error": "Invalid timestamp format"}, status=400)

#         today = now().date()

#         # ✅ Attendance logic remains same
#         record, created = Attendance.objects.get_or_create(
#             student_id=student_id,
#             date=today,
#             defaults={
#                 "name": name,
#                 "email": email,
#                 "course": course,
#                 "clock_in": now(),
#             },
#         )

#         if not created:
#             if record.clock_out is None:
#                 record.clock_out = now()
#                 record.save()
#                 return Response({
#                     "message": "Clock Out recorded",
#                     "record": {
#                         "name": record.name,
#                         "student_id": record.student_id,
#                         "email": record.email,
#                         "course": record.course,
#                         "clock_in": record.clock_in,
#                         "clock_out": record.clock_out,
#                         "date": str(record.date),
#                     }
#                 })
#             else:
#                 return Response(
#                     {"message": "Already clocked out today"},
#                     status=status.HTTP_400_BAD_REQUEST,
#                 )

#         return Response({
#             "message": "Clock In recorded",
#             "record": {
#                 "name": record.name,
#                 "student_id": record.student_id,
#                 "email": record.email,
#                 "course": record.course,
#                 "clock_in": record.clock_in,
#                 "clock_out": record.clock_out,
#                 "date": str(record.date),
#             }
#         })

# #only gps location📍📍📍📍📍📍📍📍😍😍😍💋💋💋💋💋🤬🤬🤬🤬🤬🤬🤬😭😭😭😭😭😭😭😭😭
# ALLOWED_LAT = 17.6868159
# ALLOWED_LON = 83.2184815
# ALLOWED_RADIUS = 4000  # meters

# def calculate_distance(lat1, lon1, lat2, lon2):
#     R = 6371000  # meters
#     dlat = radians(lat2 - lat1)
#     dlon = radians(lon2 - lon1)
#     a = sin(dlat/2)**2 + cos(radians(lat1)) * cos(radians(lat2)) * sin(dlon/2)**2
#     c = 2 * atan2(sqrt(a), sqrt(1 - a))
#     return R * c

# class RecordAttendance(APIView):
#     permission_classes = [permissions.IsAuthenticated]

#     def post(self, request):
#         user = request.user
#         if not hasattr(user, 'studentprofile'):
#             return Response({'error': 'Only students can record attendance'}, status=status.HTTP_403_FORBIDDEN)

#         latitude = request.data.get('latitude')
#         longitude = request.data.get('longitude')

#         if not latitude or not longitude:
#             return Response({'error': 'Location data is required'}, status=status.HTTP_400_BAD_REQUEST)

#         distance = calculate_distance(float(latitude), float(longitude), ALLOWED_LAT, ALLOWED_LON)
#         if distance > ALLOWED_RADIUS:
#             return Response({'error': f'You are not in the allowed location. Distance: {distance:.2f}m'},
#                             status=status.HTTP_403_FORBIDDEN)

#         # ✅ Student is within allowed radius — record attendance
#         Attendance.objects.create(student=user.studentprofile)
#         return Response({'message': 'Attendance recorded successfully!'}, status=status.HTTP_201_CREATED)



# # --- Location Constants ---
# ALLOWED_LAT = 17.0076551
# ALLOWED_LON =   82.2277572
# ALLOWED_RADIUS = 3000  # meters

# def calculate_distance(lat1, lon1, lat2, lon2):
#     """Returns distance in meters between two lat/lon points."""
#     R = 6371000  # Earth radius in meters
#     dlat = radians(lat2 - lat1)
#     dlon = radians(lon2 - lon1)
#     a = sin(dlat/2)**2 + cos(radians(lat1)) * cos(radians(lat2)) * sin(dlon/2)**2
#     c = 2 * atan2(sqrt(a), sqrt(1 - a))
#     return R * c

# class RecordAttendance(APIView):
#     permission_classes = [permissions.IsAuthenticated]

#     def post(self, request):
#         user = request.user

#         # --- Determine user type ---
#         is_student = hasattr(user, 'studentprofile')
#         is_admin = hasattr(user, 'adminprofile')

#         if not is_student and not is_admin:
#             return Response({'error': 'Only students or admins can record attendance'}, status=403)

#         # --- Student location check ---
#         if is_student:
#             latitude = request.data.get('latitude')
#             longitude = request.data.get('longitude')
#             if not latitude or not longitude:
#                 return Response({'error': 'Location data is required'}, status=400)

#             distance = calculate_distance(float(latitude), float(longitude), ALLOWED_LAT, ALLOWED_LON)
#             if distance > ALLOWED_RADIUS:
#                 return Response({'error': f'You are not in the allowed location. Distance: {distance:.2f}m'},
#                                 status=403)

#         # --- Parse QR data ---
#         student_id = request.data.get("student_id")
#         name = request.data.get("name")
#         email = request.data.get("email")
#         course = request.data.get("course")
#         timestamp = request.data.get("timestamp")

#         # --- Validate QR timestamp (1 min expiration) ---
#         if timestamp:
#             try:
#                 qr_time = parser.isoparse(timestamp)
#                 if qr_time.tzinfo is None:
#                     qr_time = make_aware(qr_time)
#                 if now() - qr_time > timedelta(minutes=5):
#                     return Response({"error": "⚠️ QR Code expired. Please generate a new one."},
#                                     status=400)
#             except Exception as e:
#                 return Response({"error": "Invalid timestamp format"}, status=400)

#         today = now().date()

#         # --- Clock In / Clock Out Logic ---
#         record, created = Attendance.objects.get_or_create(
#             student_id=student_id,
#             date=today,
#             defaults={
#                 "student": user.studentprofile if is_student else None,
#                 "name": name,
#                 "email": email,
#                 "course": course,
#                 "clock_in": now(),
#             },
#         )

#         if not created:
#             if record.clock_out is None:
#                 record.clock_out = now()
#                 record.save()
#                 return Response({
#                     "message": "Clock Out recorded",
#                     "record": {
#                         "name": record.name,
#                         "student_id": record.student_id,
#                         "email": record.email,
#                         "course": record.course,
#                         "clock_in": record.clock_in,
#                         "clock_out": record.clock_out,
#                         "date": str(record.date),
#                     }
#                 })
#             else:
#                 return Response({"message": "Already clocked out today"}, status=400)

#         return Response({
#             "message": "Clock In recorded",
#             "record": {
#                 "name": record.name,
#                 "student_id": record.student_id,
#                 "email": record.email,
#                 "course": record.course,
#                 "clock_in": record.clock_in,
#                 "clock_out": record.clock_out,
#                 "date": str(record.date),
#             }
#         })

# #🔍🔍🔍🔍🔍🔍🔍🔍
# # --- Allowed location constants ---
# ALLOWED_LAT = 17.0076551
# ALLOWED_LON = 82.2277572
# ALLOWED_RADIUS = 3000  # meters

# # --- Haversine distance calculation ---
# def calculate_distance(lat1, lon1, lat2, lon2):
#     R = 6371000  # Earth radius in meters
#     dlat = radians(lat2 - lat1)
#     dlon = radians(lon2 - lon1)
#     a = sin(dlat/2)**2 + cos(radians(lat1)) * cos(radians(lat2)) * sin(dlon/2)**2
#     c = 2 * atan2(sqrt(a), sqrt(1 - a))
#     return R * c

# class RecordAttendance(APIView):
#     permission_classes = [permissions.IsAuthenticated]  # Only logged-in users

#     def post(self, request):
#         user = request.user

#         # --- GPS check ---
#         latitude = request.data.get('latitude')
#         longitude = request.data.get('longitude')

#         if not latitude or not longitude:
#             return Response({'error': 'Location data is required'}, status=400)

#         distance = calculate_distance(float(latitude), float(longitude), ALLOWED_LAT, ALLOWED_LON)
#         if distance > ALLOWED_RADIUS:
#             return Response({'error': f'⛔ You are not in the allowed location. Distance: {distance:.2f}m'},
#                             status=403)

#         # --- Parse QR data ---
#         student_id = request.data.get("student_id")
#         name = request.data.get("name")
#         email = request.data.get("email")
#         course = request.data.get("course")
#         timestamp = request.data.get("timestamp")

#         # --- QR timestamp check (5 min validity) ---
#         if timestamp:
#             try:
#                 qr_time = parser.isoparse(timestamp)
#                 if qr_time.tzinfo is None:
#                     qr_time = make_aware(qr_time)
#                 if now() - qr_time > timedelta(minutes=5):
#                     return Response({"error": "⚠️ QR Code expired. Please generate a new one."},
#                                     status=400)
#             except Exception as e:
#                 return Response({"error": "Invalid timestamp format"}, status=400)

#         today = now().date()

#         # --- Clock In / Clock Out logic ---
#         record, created = Attendance.objects.get_or_create(
#             student_id=student_id,
#             date=today,
#             defaults={
#                 "name": name,
#                 "email": email,
#                 "course": course,
#                 "clock_in": now(),
#             },
#         )

#         if not created:
#             if record.clock_out is None:
#                 record.clock_out = now()
#                 record.save()
#                 return Response({
#                     "message": "Clock Out recorded",
#                     "record": {
#                         "name": record.name,
#                         "student_id": record.student_id,
#                         "email": record.email,
#                         "course": record.course,
#                         "clock_in": record.clock_in,
#                         "clock_out": record.clock_out,
#                         "date": str(record.date),
#                     }
#                 })
#             else:
#                 return Response({"message": "Already clocked out today"}, status=400)

#         return Response({
#             "message": "Clock In recorded",
#             "record": {
#                 "name": record.name,
#                 "student_id": record.student_id,
#                 "email": record.email,
#                 "course": record.course,
#                 "clock_in": record.clock_in,
#                 "clock_out": record.clock_out,
#                 "date": str(record.date),
#             }
#         })
#👩🏻‍🎓👩🏻‍🎓👩🏻‍🎓👩🏻‍🎓👩🏻‍🎓👩🏻‍🎓👩🏻‍🎓👩🏻‍🎓
# # Allowed location constants
# ALLOWED_LAT = 17.0076551
# ALLOWED_LON = 82.2277572
# ALLOWED_RADIUS = 3000  # meters

# def calculate_distance(lat1, lon1, lat2, lon2):
#     """Returns distance in meters between two lat/lon points using Haversine formula."""
#     R = 6371000  # Earth radius in meters
#     dlat = radians(lat2 - lat1)
#     dlon = radians(lon2 - lon1)
#     a = sin(dlat/2)**2 + cos(radians(lat1)) * cos(radians(lat2)) * sin(dlon/2)**2
#     c = 2 * atan2(sqrt(a), sqrt(1 - a))
#     return R * c
# class RecordAttendance(APIView):
#     permission_classes = [permissions.IsAuthenticated]

#     def post(self, request):
#         user = request.user

#         # --- Determine user type ---
#         is_student = hasattr(user, 'studentprofile')
#         is_admin = hasattr(user, 'adminprofile') or user.is_staff or user.is_superuser

#         if not is_student and not is_admin:
#             return Response({'error': 'Only students or admins can record attendance'}, status=403)

#         # --- GPS Location check for BOTH ---
#         latitude = request.data.get('latitude')
#         longitude = request.data.get('longitude')
#         if not latitude or not longitude:
#             return Response({'error': 'Location data is required'}, status=400)

#         distance = calculate_distance(float(latitude), float(longitude), ALLOWED_LAT, ALLOWED_LON)
#         if distance > ALLOWED_RADIUS:
#             return Response({'error': f'⛔ You are not in the allowed location. Distance: {distance:.2f}m'}, status=403)

#         # --- Parse QR data ---
#         student_id = request.data.get("student_id")
#         name = request.data.get("name")
#         email = request.data.get("email")
#         course = request.data.get("course")
#         timestamp = request.data.get("timestamp")

#         # --- QR timestamp validation (5 min) ---
#         if timestamp:
#             try:
#                 qr_time = parser.isoparse(timestamp)
#                 if qr_time.tzinfo is None:
#                     qr_time = make_aware(qr_time)
#                 if now() - qr_time > timedelta(minutes=5):
#                     return Response({"error": "⚠️ QR Code expired. Please generate a new one."}, status=400)
#             except Exception:
#                 return Response({"error": "Invalid timestamp format"}, status=400)

#         today = now().date()

#         # --- Clock In / Clock Out ---
#         record, created = Attendance.objects.get_or_create(
#             student_id=student_id,
#             date=today,
#             defaults={
#                 "student": user.studentprofile if is_student else None,
#                 "name": name,
#                 "email": email,
#                 "course": course,
#                 "clock_in": now(),
#             },
#         )

#         if not created:
#             if record.clock_out is None:
#                 record.clock_out = now()
#                 record.save()
#                 return Response({
#                     "message": "Clock Out recorded",
#                     "record": {
#                         "name": record.name,
#                         "student_id": record.student_id,
#                         "email": record.email,
#                         "course": record.course,
#                         "clock_in": record.clock_in,
#                         "clock_out": record.clock_out,
#                         "date": str(record.date),
#                     }
#                 })
#             else:
#                 return Response({"message": "Already clocked out today"}, status=400)

#         return Response({
#             "message": "Clock In recorded",
#             "record": {
#                 "name": record.name,
#                 "student_id": record.student_id,
#                 "email": record.email,
#                 "course": record.course,
#                 "clock_in": record.clock_in,
#                 "clock_out": record.clock_out,
#                 "date": str(record.date),
#             }
#         })


ALLOWED_LAT = 17.0195457
ALLOWED_LON = 82.2440585
ALLOWED_RADIUS = 3000  # meters

def calculate_distance(lat1, lon1, lat2, lon2):
    R = 6371000  # meters
    dlat = radians(lat2 - lat1)
    dlon = radians(lon2 - lon1)
    a = sin(dlat/2)**2 + cos(radians(lat1)) * cos(radians(lat2)) * sin(dlon/2)**2
    c = 2 * atan2(sqrt(a), sqrt(1 - a))
    return R * c

# class RecordAttendance(APIView):
#     permission_classes = [permissions.IsAuthenticated]

#     def post(self, request):
#         user = request.user
#         # --- GPS check ---
#         latitude = request.data.get("latitude")
#         longitude = request.data.get("longitude")
#         if not latitude or not longitude:
#             return Response({"error": "Location data is required"}, status=400)

#         distance = calculate_distance(float(latitude), float(longitude), ALLOWED_LAT, ALLOWED_LON)
#         if distance > ALLOWED_RADIUS:
#             return Response({"error": f"You are not in the allowed location. Distance: {distance:.2f}m"}, status=403)

#         # --- QR data ---
#         name = request.data.get("name")
#         email = request.data.get("email")
#         student_id = request.data.get("student_id")
#         course = request.data.get("course")
#         timestamp = request.data.get("timestamp")

#         if not all([name, email, student_id, course, timestamp]):
#             return Response({"error": "All QR data fields are required"}, status=400)

#         # --- Timestamp check (5 min) ---
#         try:
#             qr_time = parser.isoparse(timestamp)
#             if qr_time.tzinfo is None:
#                 qr_time = make_aware(qr_time)
#             if now() - qr_time > timedelta(minutes=5):
#                 return Response({"error": "QR Code expired. Generate a new one."}, status=400)
#         except Exception:
#             return Response({"error": "Invalid timestamp format"}, status=400)

#         today = now().date()

#         # --- Clock In / Clock Out ---
#         try:
#             record, created = Attendance.objects.get_or_create(
#                 student_id=student_id,
#                 date=today,
#                 defaults={
#                     "name": name,
#                     "email": email,
#                     "course": course,
#                     "clock_in": now()
#                 }
#             )
#         except Exception as e:
#             return Response({"error": f"DB Error: {e}"}, status=500)

#         if not created:
#             if record.clock_out is None:
#                 record.clock_out = now()
#                 record.save()
#                 return Response({
#                     "message": "Clock Out recorded",
#                     "record": {
#                         "name": record.name,
#                         "student_id": record.student_id,
#                         "email": record.email,
#                         "course": record.course,
#                         "clock_in": record.clock_in,
#                         "clock_out": record.clock_out,
#                         "date": str(record.date),
#                     }
#                 })
#             else:
#                 return Response({"message": "Already clocked out today"}, status=400)

#         return Response({
#             "message": "Clock In recorded",
#             "record": {
#                 "name": record.name,
#                 "student_id": record.student_id,
#                 "email": record.email,
#                 "course": record.course,
#                 "clock_in": record.clock_in,
#                 "clock_out": record.clock_out,
#                 "date": str(record.date),
#             }
#         })
class RecordAttendance(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def post(self, request):
        user = request.user

        # --- GPS check ---
        latitude = request.data.get("latitude")
        longitude = request.data.get("longitude")
        if not latitude or not longitude:
            return Response({"error": "Location data is required"}, status=400)

        distance = calculate_distance(float(latitude), float(longitude), ALLOWED_LAT, ALLOWED_LON)
        if distance > ALLOWED_RADIUS:
            return Response({"error": f"You are not in the allowed location. Distance: {distance:.2f}m"}, status=403)

        # --- QR data ---
        name = request.data.get("name")
        email = request.data.get("email")
        student_id = request.data.get("student_id")
        course = request.data.get("course")
        timestamp = request.data.get("timestamp")
        qr_type = request.data.get("action")  # "Clock In" or "Clock Out"

        if not all([name, email, student_id, course, timestamp]):
            return Response({"error": "All QR data fields are required"}, status=400)

        # --- Timestamp validation ---
        try:
            qr_time = parser.isoparse(timestamp)
            if qr_time.tzinfo is None:
                qr_time = make_aware(qr_time)
            if now() - qr_time > timedelta(minutes=5):
                return Response({"error": "QR Code expired. Generate a new one."}, status=400)
        except Exception:
            return Response({"error": "Invalid timestamp format"}, status=400)

        today = now().date()

        # --- Get or create record ---
        try:
            record, created = Attendance.objects.get_or_create(
                student_id=student_id,
                date=today,
                defaults={
                    "name": name,
                    "email": email,
                    "course": course,
                    "clock_in": now()
                }
            )
        except Exception as e:
            return Response({"error": f"DB Error: {e}"}, status=500)

        # --- Now you can safely check the record ---
        if record.clock_in and record.clock_out:
            return Response({"error": "You have already taken attendance today."}, status=400)

        if not record.clock_in and qr_type.lower() == "clock out":
            return Response({"error": "You must clock in before clocking out."}, status=400)

        # --- Clock In / Clock Out ---
        if created:
            msg = "Clock In recorded"
        elif record.clock_out is None:
            record.clock_out = now()
            record.save()
            msg = "Clock Out recorded"
        else:
            return Response({"message": "Already clocked out today"}, status=400)

        return Response({
            "message": msg,
            "record": {
                "name": record.name,
                "student_id": record.student_id,
                "email": record.email,
                "course": record.course,
                "clock_in": record.clock_in,
                "clock_out": record.clock_out,
                "date": str(record.date),
            }
        })


class AttendanceList(ListAPIView):
    serializer_class = AttendanceSerializer
    permission_classes = [IsAuthenticated]  # or AllowAny if public
    
    def get_queryset(self):
        user = self.request.user
        # If admin/staff → show all records
        if user.is_superuser or user.is_staff:
            return Attendance.objects.all().order_by("-date", "-clock_in")

        # If student → show only their own attendance
        return Attendance.objects.filter(email=user.email).order_by("-date", "-clock_in")
    

# backend/Admin/views.py




# ✅ Fetch Profile (Admin / Student)
class ProfileView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def get(self, request):
        user = request.user
        if user.is_superuser or user.is_staff:
            serializer = AdminProfileSerializer(user)
            role = "admin"
        else:
            student_profile = getattr(user, "profile", None)
            if not student_profile:
                return Response({"error": "Profile not found"}, status=404)
            serializer = StudentFullProfileSerializer(student_profile)
            role = "student"
        return Response({"role": role, "data": serializer.data}, status=200)


# ✅ Update Profile (Student: name, email, phone — Admin: name, email)
class UpdateProfileView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def put(self, request):
        user = request.user

        # If admin
        if user.is_superuser or user.is_staff:
            user.username = request.data.get("username", user.username)
            user.first_name = request.data.get("first_name", user.first_name)
            user.last_name = request.data.get("last_name", user.last_name)
            user.email = request.data.get("email", user.email)
            user.save()
            return Response({"message": "Admin profile updated successfully."}, status=200)

        # If student
        profile = getattr(user, "profile", None)
        if not profile:
            return Response({"error": "Profile not found"}, status=404)

        serializer = UpdateProfileSerializer(profile, data=request.data, partial=True)
        if serializer.is_valid():
            serializer.save()
            return Response({"message": "Student profile updated successfully."}, status=200)
        return Response(serializer.errors, status=400)


# ✅ Change Password
class ChangePasswordView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def post(self, request):
        serializer = ChangePasswordSerializer(data=request.data)
        if serializer.is_valid():
            user = request.user
            old_password = serializer.validated_data["old_password"]
            new_password = serializer.validated_data["new_password"]

            if not user.check_password(old_password):
                return Response({"error": "Old password is incorrect"}, status=400)

            user.set_password(new_password)
            user.save()
            return Response({"message": "Password changed successfully!"}, status=200)
        return Response(serializer.errors, status=400)
