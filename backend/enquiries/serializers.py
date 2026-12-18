import re
from rest_framework import serializers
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

PHONE_RE = re.compile(r"^\+?\d{10,13}$")


def clean_phone(value):
    cleaned = re.sub(r"[\s()-]", "", value or "")
    if not PHONE_RE.match(cleaned):
        raise serializers.ValidationError("Enter a valid 10 to 13 digit phone number.")
    return cleaned


def split_lines(text):
    return [line.strip() for line in (text or "").splitlines() if line.strip()]


def parse_pipe_list(text, left_key, right_key):
    items = []
    for line in split_lines(text):
        if "|" in line:
            left, right = line.split("|", 1)
            items.append({left_key: left.strip(), right_key: right.strip()})
        else:
            items.append({left_key: line, right_key: ""})
    return items


def resolve_image(obj, fallback_attr="image_path", field_attr="photo"):
    photo = getattr(obj, field_attr, None)
    if photo:
        return photo.url
    fallback = getattr(obj, fallback_attr, "")
    return fallback or None


class EnquirySerializer(serializers.ModelSerializer):
    # Honeypot field for spam protection (must stay empty)
    website = serializers.CharField(required=False, allow_blank=True, write_only=True)

    class Meta:
        model = Enquiry
        fields = [
            "id",
            "kind",
            "name",
            "phone",
            "whatsapp_number",
            "email",
            "service",
            "destination",
            "trip_type",
            "flight_number",
            "pickup_location",
            "drop_location",
            "travel_date",
            "return_date",
            "pickup_time",
            "vehicle_preference",
            "passengers",
            "message",
            "status",
            "created_at",
            "website",
        ]
        read_only_fields = ["id", "status", "created_at"]

    def validate_name(self, value):
        cleaned = value.strip()
        if len(cleaned) < 2:
            raise serializers.ValidationError("Please enter your full name.")
        return cleaned

    def validate_phone(self, value):
        return clean_phone(value)

    def validate_whatsapp_number(self, value):
        if not value or not value.strip():
            return ""
        return clean_phone(value)

    def validate_passengers(self, value):
        if value < 1 or value > 100:
            raise serializers.ValidationError("Passengers must be between 1 and 100.")
        return value

    def validate(self, data):
        if data.pop("website", ""):
            raise serializers.ValidationError("Spam submission detected.")
        travel, ret = data.get("travel_date"), data.get("return_date")
        if travel and ret and ret < travel:
            raise serializers.ValidationError({"return_date": "Return date cannot be before the travel date."})
        return data


class ContactMessageSerializer(serializers.ModelSerializer):
    website = serializers.CharField(required=False, allow_blank=True, write_only=True)

    class Meta:
        model = ContactMessage
        fields = ["id", "name", "phone", "email", "topic", "message", "created_at", "website"]
        read_only_fields = ["id", "created_at"]

    def validate_phone(self, value):
        return clean_phone(value)

    def validate(self, data):
        if data.pop("website", ""):
            raise serializers.ValidationError("Spam submission detected.")
        return data


class HomepageSlideSerializer(serializers.ModelSerializer):
    image_url = serializers.SerializerMethodField()

    class Meta:
        model = HomepageSlide
        fields = ["id", "title", "location_label", "region", "caption", "image_url", "cta_link"]

    def get_image_url(self, obj):
        return resolve_image(obj, fallback_attr="image_path", field_attr="image")


class ServiceSerializer(serializers.ModelSerializer):
    highlights = serializers.SerializerMethodField()

    class Meta:
        model = Service
        fields = ["id", "name", "slug", "category", "summary", "highlights", "image_path"]

    def get_highlights(self, obj):
        return split_lines(obj.highlights)


class VehicleSerializer(serializers.ModelSerializer):
    image_url = serializers.SerializerMethodField()

    class Meta:
        model = Vehicle
        fields = [
            "id",
            "name",
            "slug",
            "category",
            "seats",
            "luggage",
            "ac_info",
            "ideal_for",
            "summary",
            "image_url",
            "is_featured",
        ]

    def get_image_url(self, obj):
        return resolve_image(obj, fallback_attr="image_path", field_attr="photo")


class DestinationSerializer(serializers.ModelSerializer):
    photo_url = serializers.SerializerMethodField()
    photo_alt = serializers.SerializerMethodField()
    photo_credit = serializers.CharField(read_only=True)
    highlights = serializers.SerializerMethodField()

    class Meta:
        model = Destination
        fields = [
            "id",
            "name",
            "slug",
            "state",
            "region",
            "summary",
            "highlights",
            "best_time",
            "photo_url",
            "photo_alt",
            "photo_credit",
            "is_featured",
        ]

    def get_photo_url(self, obj):
        # Preserve exact API contract: photo_url is null unless a photo was attached,
        # while exposing image_path fallback separately on frontend or when image_path is set?
        # Wait: existing DestinationPhotoTests asserts photo_url is None when no photo is attached!
        # Let's keep photo_url strictly reflecting obj.photo (preserving test compatibility)
        # and add image_url for resolved image_path fallback.
        return obj.photo.url if obj.photo else None

    def to_representation(self, instance):
        data = super().to_representation(instance)
        data["image_url"] = (instance.photo.url if instance.photo else None) or instance.image_path or None
        return data

    def get_photo_alt(self, obj):
        return obj.photo_alt or f"{obj.name}, {obj.state}".strip(", ")

    def get_highlights(self, obj):
        return split_lines(obj.highlights)


class TourPackageSerializer(serializers.ModelSerializer):
    destination_name = serializers.SerializerMethodField()
    destination_photo_url = serializers.SerializerMethodField()
    image_url = serializers.SerializerMethodField()
    highlights = serializers.SerializerMethodField()
    itinerary_days = serializers.SerializerMethodField()
    inclusions_list = serializers.SerializerMethodField()
    exclusions_list = serializers.SerializerMethodField()
    important_info_list = serializers.SerializerMethodField()
    places_list = serializers.SerializerMethodField()

    class Meta:
        model = TourPackage
        fields = [
            "id",
            "slug",
            "title",
            "category",
            "destination_name",
            "destination_photo_url",
            "image_url",
            "duration",
            "starting_price",
            "places_covered",
            "places_list",
            "summary",
            "overview",
            "highlights",
            "itinerary_days",
            "inclusions_list",
            "exclusions_list",
            "important_info_list",
            "is_featured",
        ]

    def get_destination_name(self, obj):
        return obj.destination.name if obj.destination else None

    def get_destination_photo_url(self, obj):
        if obj.destination and obj.destination.photo:
            return obj.destination.photo.url
        return None

    def get_image_url(self, obj):
        if obj.photo:
            return obj.photo.url
        if obj.image_path:
            return obj.image_path
        if obj.destination:
            if obj.destination.photo:
                return obj.destination.photo.url
            if obj.destination.image_path:
                return obj.destination.image_path
        return None

    def get_highlights(self, obj):
        return split_lines(obj.highlights)

    def get_itinerary_days(self, obj):
        return parse_pipe_list(obj.itinerary, "title", "description")

    def get_inclusions_list(self, obj):
        return split_lines(obj.inclusions)

    def get_exclusions_list(self, obj):
        return split_lines(obj.exclusions)

    def get_important_info_list(self, obj):
        return split_lines(obj.important_info)

    def get_places_list(self, obj):
        if not obj.places_covered:
            return []
        return [p.strip() for p in re.split(r"[→,|·]+", obj.places_covered) if p.strip()]


class CabRouteSerializer(serializers.ModelSerializer):
    popular_stops_list = serializers.SerializerMethodField()
    vehicle_options_list = serializers.SerializerMethodField()
    faqs_list = serializers.SerializerMethodField()

    class Meta:
        model = CabRoute
        fields = [
            "id",
            "slug",
            "title",
            "origin",
            "destination_city",
            "region",
            "route_kind",
            "distance_info",
            "duration_info",
            "fare_info",
            "overview",
            "popular_stops_list",
            "vehicle_options_list",
            "faqs_list",
            "image_path",
        ]

    def get_popular_stops_list(self, obj):
        return split_lines(obj.popular_stops)

    def get_vehicle_options_list(self, obj):
        return split_lines(obj.vehicle_options)

    def get_faqs_list(self, obj):
        return parse_pipe_list(obj.faqs, "question", "answer")


class AirportServiceSerializer(serializers.ModelSerializer):
    class Meta:
        model = AirportService
        fields = ["id", "name", "iata_code", "city", "terminal_info", "summary", "image_path"]


class BlogPostSerializer(serializers.ModelSerializer):
    image_url = serializers.SerializerMethodField()
    paragraphs = serializers.SerializerMethodField()

    class Meta:
        model = BlogPost
        fields = [
            "id",
            "slug",
            "title",
            "category",
            "author",
            "published_label",
            "read_time",
            "excerpt",
            "paragraphs",
            "image_url",
        ]

    def get_image_url(self, obj):
        return resolve_image(obj, fallback_attr="image_path", field_attr="photo")

    def get_paragraphs(self, obj):
        return [p.strip() for p in re.split(r"\n\s*\n", obj.content or "") if p.strip()]


class TestimonialSerializer(serializers.ModelSerializer):
    initials = serializers.SerializerMethodField()

    class Meta:
        model = Testimonial
        fields = ["id", "author", "text", "rating", "trip_label", "location", "initials"]

    def get_initials(self, obj):
        parts = [p[0].upper() for p in (obj.author or "").split() if p]
        return "".join(parts[:2]) or "SR"


class FAQSerializer(serializers.ModelSerializer):
    class Meta:
        model = FAQ
        fields = ["id", "question", "answer", "category"]
