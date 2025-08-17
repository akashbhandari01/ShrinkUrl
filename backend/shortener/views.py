import random
import string
from django.shortcuts import get_object_or_404, redirect
from rest_framework.decorators import api_view
from rest_framework.response import Response
from .models import ShortURL
from .serializers import ShortURLSerializer

def generate_short_code(length=6):
    return ''.join(random.choices(string.ascii_letters + string.digits, k=length))

@api_view(['POST'])
def create_short_url(request):
    original_url = request.data.get('original_url')
    custom_code = request.data.get('custom_code')

    if not original_url:
        return Response({'error': 'original_url is required'}, status=400)

    # Validate or generate short code
    if custom_code:
        if not custom_code.isalnum() or len(custom_code) > 10:
            return Response({'error': 'custom_code must be alphanumeric and <= 10 chars'}, status=400)
        if ShortURL.objects.filter(short_code=custom_code).exists():
            return Response({'error': 'custom_code already taken'}, status=400)
        short_code = custom_code
    else:
        short_code = generate_short_code()
        while ShortURL.objects.filter(short_code=short_code).exists():
            short_code = generate_short_code()

    short_obj = ShortURL.objects.create(original_url=original_url, short_code=short_code)
    serializer = ShortURLSerializer(short_obj, context={'request': request})
    return Response(serializer.data, status=201)

def redirect_url(request, code):
    url_obj = get_object_or_404(ShortURL, short_code=code)
    url_obj.clicks = (url_obj.clicks or 0) + 1
    url_obj.save(update_fields=['clicks'])
    return redirect(url_obj.original_url)
