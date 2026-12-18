from django.db import migrations

SERVICES = [
    ("Airport Transfers", "Pickups and drops at major airports across India, with on-time scheduling."),
    ("Local & Hourly Cabs", "Flexible city and sightseeing rides, booked by the hour or by the day."),
    ("Outstation Cabs", "One-way and round-trip travel between cities and tourist destinations."),
    ("Wedding Cars", "Decorated and luxury vehicles for wedding functions and guest transport."),
    ("Corporate & Events", "Employee transport, business travel and event logistics."),
    ("Tour Packages", "Curated holidays across Rajasthan and other states, planned around you."),
    ("Custom Tours", "Tailored itineraries for families, groups and special occasions."),
    ("Tempo Traveller", "Group transport for families, pilgrims and corporate teams."),
]
VEHICLES = [
    ("Hatchback", "Hatchback"), ("Sedan", "Sedan"), ("SUV", "SUV"), ("Ertiga", "MUV"),
    ("Innova Crysta", "MUV"), ("Urbania", "Tempo Traveller"), ("Tempo Traveller", "Tempo Traveller"),
]
DESTINATIONS = [
    ("Jaipur", "Rajasthan"), ("Udaipur", "Rajasthan"), ("Jodhpur", "Rajasthan"),
    ("Jaisalmer", "Rajasthan"), ("Pushkar", "Rajasthan"), ("Mount Abu", "Rajasthan"),
    ("Ajmer", "Rajasthan"), ("Bikaner", "Rajasthan"), ("Delhi", "Delhi"), ("Agra", "Uttar Pradesh"),
    ("Varanasi", "Uttar Pradesh"), ("Manali", "Himachal Pradesh"), ("Rishikesh", "Uttarakhand"),
    ("Kashmir", "Jammu & Kashmir"), ("Goa", "Goa"),
]
FAQS = [
    ("How can I book a cab?", "Call or WhatsApp +91 96492 74278, email info@srgholiday.com, or submit an enquiry on this website. Our team confirms availability and fare before any booking."),
    ("Do you provide airport transfers?", "Yes. We offer airport pickups and drops at several major airports across India."),
    ("Can I arrange an outstation trip?", "Yes. One-way and round-trip outstation cabs are available between cities and tourist destinations."),
    ("Are customised tour packages available?", "Yes. Tour packages can be tailored for families, groups and special occasions."),
    ("How can I enquire about a vehicle?", "Choose a vehicle type on the enquiry form or contact us directly. We will confirm seating and availability with you."),
    ("How can I contact SRG?", "Phone or WhatsApp +91 96492 74278, or email info@srgholiday.com."),
    ("How are bookings confirmed?", "Submitting a form creates an enquiry. A booking is confirmed only after our team verifies the details with you."),
]


def seed(apps, schema_editor):
    Service = apps.get_model("enquiries", "Service")
    Vehicle = apps.get_model("enquiries", "Vehicle")
    Destination = apps.get_model("enquiries", "Destination")
    FAQ = apps.get_model("enquiries", "FAQ")
    if Service.objects.exists():
        return
    for i, (name, summary) in enumerate(SERVICES):
        Service.objects.create(name=name, summary=summary, order=i)
    for i, (name, category) in enumerate(VEHICLES):
        Vehicle.objects.create(name=name, category=category, order=i)
    for i, (name, state) in enumerate(DESTINATIONS):
        Destination.objects.create(name=name, state=state, order=i)
    for i, (q, a) in enumerate(FAQS):
        FAQ.objects.create(question=q, answer=a, order=i)


class Migration(migrations.Migration):
    dependencies = [("enquiries", "0001_initial")]
    operations = [migrations.RunPython(seed, migrations.RunPython.noop)]
