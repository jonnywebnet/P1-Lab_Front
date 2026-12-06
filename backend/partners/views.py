from rest_framework import generics, serializers, throttling
from .models import Listing

class ListingSerializer(serializers.ModelSerializer):
    class Meta:
        model = Listing
        fields = ['id','name','city','category','description','email','sponsored']
        read_only_fields = ['sponsored']
        extra_kwargs = {'email': {'write_only': True}}

class SubmissionLimit(throttling.AnonRateThrottle):
    scope = 'submissions'

class Directory(generics.ListCreateAPIView):
    queryset = Listing.objects.filter(approved=True)
    serializer_class = ListingSerializer

    def get_throttles(self):
        return [SubmissionLimit()] if self.request.method == 'POST' else []
