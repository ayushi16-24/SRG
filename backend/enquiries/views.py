from django.db.models import Q
from django.shortcuts import get_object_or_404
from rest_framework import generics
from rest_framework.throttling import AnonRateThrottle
from .models import (
    AirportService,
    BlogPost,
    CabRoute,
    ContactMessage,
    Destination,
    Enquiry,
    FAQ,
    HomepageSlide,
    Service,
    Testimonial,
    TourPackage,
    Vehicle,
)
from .serializers import (
    AirportServiceSerializer,
    BlogPostSerializer,
    CabRouteSerializer,
    ContactMessageSerializer,
    DestinationSerializer,
    EnquirySerializer,
    FAQSerializer,
    HomepageSlideSerializer,
    ServiceSerializer,
    TestimonialSerializer,
    TourPackageSerializer,
    VehicleSerializer,
)


class EnquiryCreateView(generics.CreateAPIView):
    queryset = Enquiry.objects.all()
    serializer_class = EnquirySerializer
    throttle_classes = [AnonRateThrottle]


class ContactCreateView(generics.CreateAPIView):
    queryset = ContactMessage.objects.all()
    serializer_class = ContactMessageSerializer
    throttle_classes = [AnonRateThrottle]


class HomepageSlideList(generics.ListAPIView):
    queryset = HomepageSlide.objects.filter(is_published=True)
    serializer_class = HomepageSlideSerializer


class ServiceList(generics.ListAPIView):
    serializer_class = ServiceSerializer

    def get_queryset(self):
        qs = Service.objects.filter(is_published=True)
        cat = self.request.query_params.get("category")
        if cat:
            qs = qs.filter(category__icontains=cat)
        return qs


class VehicleList(generics.ListAPIView):
    queryset = Vehicle.objects.filter(is_published=True)
    serializer_class = VehicleSerializer


class DestinationList(generics.ListAPIView):
    serializer_class = DestinationSerializer

    def get_queryset(self):
        qs = Destination.objects.filter(is_published=True)
        q = self.request.query_params.get("q")
        region = self.request.query_params.get("region")
        if q:
            qs = qs.filter(Q(name__icontains=q) | Q(state__icontains=q) | Q(summary__icontains=q))
        if region:
            qs = qs.filter(region__iexact=region)
        return qs


class DestinationDetail(generics.RetrieveAPIView):
    queryset = Destination.objects.filter(is_published=True)
    serializer_class = DestinationSerializer

    def get_object(self):
        lookup = str(self.kwargs["pk"])
        qs = self.get_queryset()
        if lookup.isdigit():
            return get_object_or_404(qs, pk=int(lookup))
        return get_object_or_404(qs, slug=lookup)


class TourPackageList(generics.ListAPIView):
    serializer_class = TourPackageSerializer

    def get_queryset(self):
        qs = TourPackage.objects.filter(is_published=True).select_related("destination")
        cat = self.request.query_params.get("category")
        q = self.request.query_params.get("q")
        if cat and cat.lower() != "all":
            qs = qs.filter(Q(category__icontains=cat) | Q(title__icontains=cat) | Q(places_covered__icontains=cat))
        if q:
            qs = qs.filter(
                Q(title__icontains=q)
                | Q(category__icontains=q)
                | Q(places_covered__icontains=q)
                | Q(summary__icontains=q)
            )
        return qs


class TourPackageDetail(generics.RetrieveAPIView):
    queryset = TourPackage.objects.filter(is_published=True).select_related("destination")
    serializer_class = TourPackageSerializer

    def get_object(self):
        lookup = str(self.kwargs["pk"])
        qs = self.get_queryset()
        if lookup.isdigit():
            return get_object_or_404(qs, pk=int(lookup))
        return get_object_or_404(qs, slug=lookup)


class CabRouteList(generics.ListAPIView):
    serializer_class = CabRouteSerializer

    def get_queryset(self):
        qs = CabRoute.objects.filter(is_published=True)
        kind = self.request.query_params.get("kind")
        region = self.request.query_params.get("region")
        if kind:
            qs = qs.filter(route_kind=kind)
        if region:
            qs = qs.filter(region__icontains=region)
        return qs


class CabRouteDetail(generics.RetrieveAPIView):
    queryset = CabRoute.objects.filter(is_published=True)
    serializer_class = CabRouteSerializer
    lookup_field = "slug"


class AirportServiceList(generics.ListAPIView):
    queryset = AirportService.objects.filter(is_published=True)
    serializer_class = AirportServiceSerializer


class BlogPostList(generics.ListAPIView):
    serializer_class = BlogPostSerializer

    def get_queryset(self):
        qs = BlogPost.objects.filter(is_published=True)
        cat = self.request.query_params.get("category")
        q = self.request.query_params.get("q")
        if cat and cat.lower() != "all":
            qs = qs.filter(category__icontains=cat)
        if q:
            qs = qs.filter(Q(title__icontains=q) | Q(excerpt__icontains=q) | Q(category__icontains=q))
        return qs


class BlogPostDetail(generics.RetrieveAPIView):
    queryset = BlogPost.objects.filter(is_published=True)
    serializer_class = BlogPostSerializer
    lookup_field = "slug"


class TestimonialList(generics.ListAPIView):
    queryset = Testimonial.objects.filter(is_published=True)
    serializer_class = TestimonialSerializer


class FAQList(generics.ListAPIView):
    serializer_class = FAQSerializer

    def get_queryset(self):
        qs = FAQ.objects.filter(is_published=True)
        cat = self.request.query_params.get("category")
        if cat and cat.lower() != "all":
            qs = qs.filter(category__icontains=cat)
        return qs
