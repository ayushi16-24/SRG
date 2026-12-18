from django.test import TestCase
from rest_framework.test import APIClient

from .models import (
    AirportService,
    BlogPost,
    CabRoute,
    ContactMessage,
    Destination,
    Enquiry,
    HomepageSlide,
    Testimonial,
    TourPackage,
)


class EnquiryAPITests(TestCase):
    def setUp(self):
        self.api = APIClient()

    def test_valid_enquiry_is_saved_as_new(self):
        r = self.api.post(
            "/api/enquiries/",
            {
                "kind": "airport",
                "name": "Asha",
                "phone": "+91 96492-74278",
                "whatsapp_number": "9649274277",
                "destination": "Jaipur",
                "trip_type": "Airport Pickup",
                "flight_number": "6E-214",
                "passengers": 2,
            },
            format="json",
        )
        self.assertEqual(r.status_code, 201)
        enquiry = Enquiry.objects.get(name="Asha")
        self.assertEqual(enquiry.phone, "+919649274278")
        self.assertEqual(enquiry.whatsapp_number, "9649274277")
        self.assertEqual(enquiry.status, Enquiry.Status.NEW)

    def test_invalid_phone_is_rejected(self):
        r = self.api.post("/api/enquiries/", {"name": "Bad", "phone": "123"}, format="json")
        self.assertEqual(r.status_code, 400)
        self.assertIn("phone", r.json())
        self.assertFalse(Enquiry.objects.filter(name="Bad").exists())

    def test_honeypot_spam_is_rejected(self):
        r = self.api.post(
            "/api/enquiries/",
            {"name": "Bot", "phone": "9649274278", "website": "http://spam.example"},
            format="json",
        )
        self.assertEqual(r.status_code, 400)
        self.assertFalse(Enquiry.objects.filter(name="Bot").exists())

    def test_return_before_travel_is_rejected(self):
        r = self.api.post(
            "/api/enquiries/",
            {
                "name": "Ravi",
                "phone": "9649274278",
                "travel_date": "2027-03-10",
                "return_date": "2027-03-05",
            },
            format="json",
        )
        self.assertEqual(r.status_code, 400)
        self.assertIn("return_date", r.json())

    def test_zero_passengers_is_rejected(self):
        r = self.api.post("/api/enquiries/", {"name": "Zero", "phone": "9649274278", "passengers": 0}, format="json")
        self.assertEqual(r.status_code, 400)


class ContactAPITests(TestCase):
    def test_contact_message_is_saved(self):
        r = APIClient().post(
            "/api/contact/",
            {"name": "Meera", "phone": "9649274278", "topic": "Wedding Cars", "message": "Hello"},
            format="json",
        )
        self.assertEqual(r.status_code, 201)
        self.assertTrue(ContactMessage.objects.filter(name="Meera").exists())


class PublishingTests(TestCase):
    def setUp(self):
        self.api = APIClient()
        self.hidden = Destination.objects.create(name="Hidden Test Place", is_published=False)
        self.shown = Destination.objects.create(name="Visible Test Place", slug="visible-test", is_published=True)

    def test_unpublished_destinations_are_not_listed(self):
        names = [d["name"] for d in self.api.get("/api/destinations/").json()]
        self.assertIn("Visible Test Place", names)
        self.assertNotIn("Hidden Test Place", names)

    def test_unpublished_destination_detail_is_404(self):
        self.assertEqual(self.api.get(f"/api/destinations/{self.hidden.pk}/").status_code, 404)
        self.assertEqual(self.api.get(f"/api/destinations/{self.shown.pk}/").status_code, 200)
        self.assertEqual(self.api.get("/api/destinations/visible-test/").status_code, 200)

    def test_package_highlights_and_itinerary_are_structured(self):
        pkg = TourPackage.objects.create(
            title="Test Package",
            slug="test-package",
            highlights="One\n\nTwo\n",
            itinerary="Day 1: Arrival | Airport pickup\nDay 2: Tour | City palace",
            destination=self.shown,
        )
        data = self.api.get(f"/api/packages/{pkg.pk}/").json()
        self.assertEqual(data["highlights"], ["One", "Two"])
        self.assertEqual(data["destination_name"], "Visible Test Place")
        self.assertEqual(len(data["itinerary_days"]), 2)
        self.assertEqual(self.api.get("/api/packages/test-package/").status_code, 200)

    def test_seeded_catalog_endpoints_available(self):
        self.assertGreaterEqual(len(self.api.get("/api/faqs/").json()), 8)
        self.assertGreaterEqual(len(self.api.get("/api/slides/").json()), 15)
        self.assertGreaterEqual(len(self.api.get("/api/routes/").json()), 20)
        self.assertGreaterEqual(len(self.api.get("/api/airports/").json()), 8)
        self.assertGreaterEqual(len(self.api.get("/api/blogs/").json()), 8)
        self.assertEqual(len(self.api.get("/api/testimonials/").json()), 11)
        self.assertEqual(self.api.get("/api/routes/jaipur-to-delhi/").status_code, 200)
        self.assertEqual(self.api.get("/api/blogs/jaipur-2-day-heritage-cab-guide/").status_code, 200)


class DestinationPhotoTests(TestCase):
    def test_photo_url_is_null_until_a_photo_is_attached(self):
        d = Destination.objects.create(name="Photo Test City", slug="photo-test-city")
        data = APIClient().get(f"/api/destinations/{d.pk}/").json()
        self.assertIsNone(data["photo_url"])
        self.assertEqual(data["photo_alt"], "Photo Test City")
