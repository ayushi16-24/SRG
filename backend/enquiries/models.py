from django.db import models


class PublishedMixin(models.Model):
    """Content that administrators manage and publish from the Django admin."""

    is_published = models.BooleanField(default=True)
    order = models.PositiveSmallIntegerField(default=0)

    class Meta:
        abstract = True
        ordering = ["order", "id"]


class Enquiry(models.Model):
    """A customer enquiry. This is a request for contact/quote, not a confirmed booking."""

    class Kind(models.TextChoices):
        CAB = "cab", "Outstation Cab"
        TOUR = "tour", "Tour Package"
        AIRPORT = "airport", "Airport Transfer"
        LOCAL = "local", "Local Hourly Cab"
        CORPORATE = "corporate", "Corporate Travel"
        WEDDING = "wedding", "Wedding Transportation"

    class Status(models.TextChoices):
        NEW = "new", "New"
        CONTACTED = "contacted", "Contacted"
        QUOTED = "quoted", "Quoted"
        CONFIRMED = "confirmed", "Confirmed"
        CLOSED = "closed", "Closed"

    kind = models.CharField(max_length=20, choices=Kind.choices, default=Kind.CAB)
    name = models.CharField(max_length=120)
    phone = models.CharField(max_length=15)
    whatsapp_number = models.CharField(max_length=15, blank=True)
    email = models.EmailField(blank=True)
    service = models.CharField(max_length=100, blank=True)
    destination = models.CharField(max_length=160, blank=True)
    trip_type = models.CharField(max_length=60, blank=True)
    flight_number = models.CharField(max_length=40, blank=True)
    pickup_location = models.CharField(max_length=200, blank=True)
    drop_location = models.CharField(max_length=200, blank=True)
    travel_date = models.DateField(null=True, blank=True)
    return_date = models.DateField(null=True, blank=True)
    pickup_time = models.TimeField(null=True, blank=True)
    vehicle_preference = models.CharField(max_length=80, blank=True)
    passengers = models.PositiveSmallIntegerField(default=1)
    message = models.TextField(blank=True)
    status = models.CharField(max_length=20, choices=Status.choices, default=Status.NEW)
    admin_notes = models.TextField(blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-created_at"]
        verbose_name_plural = "Enquiries"

    def __str__(self):
        return f"{self.get_kind_display()}: {self.name} ({self.phone})"


class ContactMessage(models.Model):
    class Status(models.TextChoices):
        NEW = "new", "New"
        REPLIED = "replied", "Replied"
        CLOSED = "closed", "Closed"

    name = models.CharField(max_length=120)
    phone = models.CharField(max_length=15)
    email = models.EmailField(blank=True)
    topic = models.CharField(max_length=100, blank=True)
    message = models.TextField()
    status = models.CharField(max_length=20, choices=Status.choices, default=Status.NEW)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-created_at"]

    def __str__(self):
        return f"Contact: {self.name} ({self.phone})"


class HomepageSlide(PublishedMixin):
    """Indian destination photography slides for the full-screen homepage hero."""

    title = models.CharField(max_length=160)
    location_label = models.CharField(max_length=120)
    region = models.CharField(max_length=80, blank=True)
    caption = models.CharField(max_length=240, blank=True)
    image = models.ImageField(upload_to="hero/", blank=True)
    image_path = models.CharField(
        max_length=240,
        blank=True,
        help_text="Static image fallback e.g. /images/dest-jaipur.jpg",
    )
    cta_link = models.CharField(max_length=200, blank=True, default="/destinations")

    def __str__(self):
        return f"{self.title} ({self.location_label})"


class Service(PublishedMixin):
    name = models.CharField(max_length=100)
    slug = models.SlugField(max_length=100, blank=True, db_index=True)
    category = models.CharField(max_length=60, blank=True, default="Cab & Travel")
    summary = models.CharField(max_length=240)
    highlights = models.TextField(blank=True, help_text="One feature per line.")
    image_path = models.CharField(max_length=240, blank=True)

    def __str__(self):
        return self.name


class Vehicle(PublishedMixin):
    name = models.CharField(max_length=80)
    slug = models.SlugField(max_length=80, blank=True, db_index=True)
    category = models.CharField(max_length=60, blank=True)
    seats = models.PositiveSmallIntegerField(null=True, blank=True, help_text="Leave blank until confirmed by SRG.")
    luggage = models.CharField(max_length=80, blank=True, help_text="Leave blank until confirmed by SRG.")
    ac_info = models.CharField(max_length=120, blank=True, default="AC · Chauffeur Driven")
    ideal_for = models.CharField(max_length=160, blank=True)
    summary = models.TextField(blank=True)
    photo = models.ImageField(upload_to="vehicles/", blank=True)
    image_path = models.CharField(max_length=240, blank=True)
    is_featured = models.BooleanField(default=True)

    def __str__(self):
        return self.name


class Destination(PublishedMixin):
    name = models.CharField(max_length=100)
    slug = models.SlugField(
        max_length=80,
        blank=True,
        db_index=True,
        help_text="Matches the photo file name, e.g. jaipur.jpg",
    )
    state = models.CharField(max_length=80, blank=True)
    region = models.CharField(max_length=80, blank=True)
    summary = models.CharField(max_length=240, blank=True)
    highlights = models.TextField(blank=True, help_text="Key attractions, one per line.")
    best_time = models.CharField(max_length=120, blank=True)
    photo = models.ImageField(upload_to="destinations/", blank=True)
    image_path = models.CharField(max_length=240, blank=True)
    photo_alt = models.CharField(max_length=200, blank=True)
    photo_credit = models.CharField(
        max_length=200,
        blank=True,
        help_text="Photographer or source, kept for licence records.",
    )
    photo_brief = models.TextField(
        blank=True,
        help_text="Internal: the shot SRG needs for this destination. Not shown on the website.",
    )
    is_featured = models.BooleanField(default=False)

    def __str__(self):
        return self.name


class TourPackage(PublishedMixin):
    title = models.CharField(max_length=160)
    slug = models.SlugField(max_length=160, blank=True, db_index=True)
    category = models.CharField(max_length=80, blank=True)
    destination = models.ForeignKey(
        Destination, null=True, blank=True, on_delete=models.SET_NULL, related_name="packages"
    )
    duration = models.CharField(max_length=60, blank=True, help_text="Only enter a duration SRG has confirmed.")
    starting_price = models.CharField(
        max_length=80,
        blank=True,
        help_text="Leave blank for 'Price on Request' until confirmed by SRG.",
    )
    places_covered = models.CharField(max_length=240, blank=True)
    summary = models.TextField(blank=True)
    overview = models.TextField(blank=True)
    highlights = models.TextField(blank=True, help_text="One highlight per line.")
    itinerary = models.TextField(
        blank=True,
        help_text="One day per line in format 'Day 1: Title | Detailed plan'.",
    )
    inclusions = models.TextField(blank=True, help_text="One inclusion per line.")
    exclusions = models.TextField(blank=True, help_text="One exclusion per line.")
    important_info = models.TextField(blank=True, help_text="One note per line.")
    photo = models.ImageField(upload_to="packages/", blank=True)
    image_path = models.CharField(max_length=240, blank=True)
    is_featured = models.BooleanField(default=False)

    def __str__(self):
        return self.title


class CabRoute(PublishedMixin):
    """City-wise cab routes and regional taxi pages managed through Django Admin."""

    class RouteKind(models.TextChoices):
        INTERCITY = "intercity", "Intercity Route"
        CITY = "city", "City Taxi Service"
        REGIONAL = "regional", "Regional Service"

    slug = models.SlugField(max_length=120, unique=True)
    title = models.CharField(max_length=160)
    origin = models.CharField(max_length=80)
    destination_city = models.CharField(max_length=80, blank=True)
    region = models.CharField(max_length=80, blank=True)
    route_kind = models.CharField(max_length=30, choices=RouteKind.choices, default=RouteKind.INTERCITY)
    distance_info = models.CharField(
        max_length=80,
        blank=True,
        help_text="Only enter verified distance or leave blank.",
    )
    duration_info = models.CharField(
        max_length=80,
        blank=True,
        help_text="Only enter verified travel duration or leave blank.",
    )
    fare_info = models.CharField(
        max_length=160,
        blank=True,
        help_text="Admin-managed fare note; leave blank for 'Confirmed on Quote'.",
    )
    overview = models.TextField(blank=True)
    popular_stops = models.TextField(blank=True, help_text="One stop or attraction per line.")
    vehicle_options = models.TextField(blank=True, help_text="One vehicle option per line.")
    faqs = models.TextField(blank=True, help_text="One FAQ per line in format 'Question | Answer'.")
    image_path = models.CharField(max_length=240, blank=True)

    def __str__(self):
        return self.title


class AirportService(PublishedMixin):
    name = models.CharField(max_length=120)
    iata_code = models.CharField(max_length=20)
    city = models.CharField(max_length=120)
    terminal_info = models.CharField(max_length=200, blank=True)
    summary = models.TextField(blank=True)
    image_path = models.CharField(max_length=240, blank=True)

    def __str__(self):
        return f"{self.name} ({self.iata_code})"


class BlogPost(PublishedMixin):
    slug = models.SlugField(max_length=160, unique=True)
    title = models.CharField(max_length=200)
    category = models.CharField(max_length=80, default="Travel Guide")
    author = models.CharField(max_length=100, default="SRG Holidays Travel Desk")
    published_label = models.CharField(max_length=40, default="Dec 2026")
    read_time = models.CharField(max_length=30, default="4 min read")
    excerpt = models.TextField(blank=True)
    content = models.TextField(help_text="Separate paragraphs with a blank line.")
    photo = models.ImageField(upload_to="blogs/", blank=True)
    image_path = models.CharField(max_length=240, blank=True)

    def __str__(self):
        return self.title


class Testimonial(PublishedMixin):
    author = models.CharField(max_length=120)
    text = models.TextField()
    rating = models.PositiveSmallIntegerField(default=5)
    trip_label = models.CharField(max_length=120, blank=True)
    location = models.CharField(max_length=80, blank=True)

    def __str__(self):
        return self.author


class FAQ(PublishedMixin):
    question = models.CharField(max_length=240)
    answer = models.TextField()
    category = models.CharField(max_length=80, default="General")

    class Meta(PublishedMixin.Meta):
        verbose_name = "FAQ"
        verbose_name_plural = "FAQs"

    def __str__(self):
        return self.question
