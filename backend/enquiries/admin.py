from django.contrib import admin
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

admin.site.site_header = "SRG Holidays Pvt. Ltd. — Content & Booking Admin"
admin.site.site_title = "SRG Holidays Admin"
admin.site.index_title = "Manage Travel Content, Routes, Packages & Enquiries"


@admin.register(Enquiry)
class EnquiryAdmin(admin.ModelAdmin):
    list_display = (
        "name",
        "phone",
        "kind",
        "service",
        "destination",
        "travel_date",
        "vehicle_preference",
        "passengers",
        "status",
        "created_at",
    )
    list_filter = ("kind", "status", "travel_date", "created_at")
    search_fields = ("name", "phone", "whatsapp_number", "email", "pickup_location", "drop_location", "destination")
    list_editable = ("status",)
    readonly_fields = ("created_at",)
    fieldsets = (
        ("Customer Details", {"fields": ("name", "phone", "whatsapp_number", "email")}),
        (
            "Trip & Service Details",
            {
                "fields": (
                    "kind",
                    "service",
                    "trip_type",
                    "destination",
                    "pickup_location",
                    "drop_location",
                    "travel_date",
                    "pickup_time",
                    "return_date",
                    "flight_number",
                    "vehicle_preference",
                    "passengers",
                    "message",
                )
            },
        ),
        ("Operations & Status", {"fields": ("status", "admin_notes", "created_at")}),
    )


@admin.register(ContactMessage)
class ContactMessageAdmin(admin.ModelAdmin):
    list_display = ("name", "phone", "email", "topic", "status", "created_at")
    list_filter = ("status", "created_at")
    list_editable = ("status",)
    search_fields = ("name", "phone", "email", "topic", "message")
    readonly_fields = ("created_at",)


class PublishedAdmin(admin.ModelAdmin):
    list_editable = ("is_published", "order")


@admin.register(HomepageSlide)
class HomepageSlideAdmin(PublishedAdmin):
    list_display = ("title", "location_label", "region", "is_published", "order")
    list_filter = ("region", "is_published")
    search_fields = ("title", "location_label", "caption")


@admin.register(Service)
class ServiceAdmin(PublishedAdmin):
    list_display = ("name", "category", "slug", "is_published", "order")
    list_filter = ("category", "is_published")
    search_fields = ("name", "summary")


@admin.register(Vehicle)
class VehicleAdmin(PublishedAdmin):
    list_display = ("name", "category", "seats", "luggage", "is_featured", "is_published", "order")
    list_filter = ("category", "is_featured", "is_published")
    search_fields = ("name", "category", "ideal_for")


@admin.register(Destination)
class DestinationAdmin(PublishedAdmin):
    list_display = ("name", "state", "region", "slug", "is_featured", "has_photo", "is_published", "order")
    list_filter = ("region", "state", "is_featured", "is_published")
    search_fields = ("name", "slug", "state", "summary")
    readonly_fields = ("photo_brief",)

    def has_photo(self, obj):
        return bool(obj.photo or obj.image_path)

    has_photo.boolean = True
    has_photo.short_description = "Photo"


@admin.register(TourPackage)
class TourPackageAdmin(PublishedAdmin):
    list_display = ("title", "category", "destination", "duration", "starting_price", "is_featured", "is_published", "order")
    list_filter = ("category", "is_featured", "is_published")
    search_fields = ("title", "places_covered", "summary", "overview")
    prepopulated_fields = {"slug": ("title",)}


@admin.register(CabRoute)
class CabRouteAdmin(PublishedAdmin):
    list_display = ("title", "origin", "destination_city", "region", "route_kind", "distance_info", "is_published", "order")
    list_filter = ("route_kind", "region", "is_published")
    search_fields = ("title", "origin", "destination_city", "region", "overview")
    prepopulated_fields = {"slug": ("title",)}


@admin.register(AirportService)
class AirportServiceAdmin(PublishedAdmin):
    list_display = ("name", "iata_code", "city", "is_published", "order")
    search_fields = ("name", "iata_code", "city")


@admin.register(BlogPost)
class BlogPostAdmin(PublishedAdmin):
    list_display = ("title", "category", "published_label", "read_time", "is_published", "order")
    list_filter = ("category", "is_published")
    search_fields = ("title", "excerpt", "content")
    prepopulated_fields = {"slug": ("title",)}


@admin.register(Testimonial)
class TestimonialAdmin(PublishedAdmin):
    list_display = ("author", "rating", "trip_label", "is_published", "order")
    list_filter = ("rating", "is_published")
    search_fields = ("author", "text", "trip_label")


@admin.register(FAQ)
class FAQAdmin(PublishedAdmin):
    list_display = ("question", "category", "is_published", "order")
    list_filter = ("category", "is_published")
    search_fields = ("question", "answer")
