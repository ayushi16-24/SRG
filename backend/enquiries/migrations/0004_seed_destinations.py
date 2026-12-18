from django.db import migrations

# (slug, name, state, required shot). Every destination named on srgholiday.com
# (cab cities, tour cities, airports, homepage tiles and states) is listed here.
DESTINATIONS = [
    ("rajasthan", "Rajasthan", "Rajasthan", "State hero: Amer Fort or Hawa Mahal in warm light"),
    ("jaipur", "Jaipur", "Rajasthan", "Hawa Mahal facade or Amer Fort at golden hour"),
    ("udaipur", "Udaipur", "Rajasthan", "Lake Pichola with City Palace and Jag Mandir"),
    ("jodhpur", "Jodhpur", "Rajasthan", "Mehrangarh Fort above the blue houses of the old city"),
    ("jaisalmer", "Jaisalmer", "Rajasthan", "Jaisalmer Fort (Sonar Quila) at sunset, or dunes at Sam"),
    ("pushkar", "Pushkar", "Rajasthan", "Pushkar Lake ghats and temples at dawn"),
    ("mount-abu", "Mount Abu", "Rajasthan", "Dilwara Temples or Nakki Lake"),
    ("ajmer", "Ajmer", "Rajasthan", "Ajmer Sharif Dargah entrance"),
    ("bikaner", "Bikaner", "Rajasthan", "Junagarh Fort walls and courtyards"),
    ("kota", "Kota", "Rajasthan", "Chambal riverfront and Kota Barrage"),
    ("khatu-shyam", "Khatu Shyam", "Rajasthan", "Khatu Shyam temple exterior"),
    ("delhi", "Delhi", "Delhi", "India Gate at dusk"),
    ("agra", "Agra", "Uttar Pradesh", "Taj Mahal from the gardens in morning light"),
    ("uttar-pradesh", "Uttar Pradesh", "Uttar Pradesh", "State hero: Taj Mahal or Varanasi ghats"),
    ("varanasi", "Varanasi", "Uttar Pradesh", "Dashashwamedh Ghat and the Ganga at dawn"),
    ("ayodhya", "Ayodhya", "Uttar Pradesh", "Ram Mandir complex"),
    ("lucknow", "Lucknow", "Uttar Pradesh", "Bara Imambara"),
    ("dehradun", "Dehradun", "Uttarakhand", "Doon valley with Himalayan foothills in view"),
    ("uttarakhand", "Uttarakhand", "Uttarakhand", "State hero: Himalayan valley or Nainital lake"),
    ("haridwar", "Haridwar", "Uttarakhand", "Har Ki Pauri ghat at evening aarti"),
    ("rishikesh", "Rishikesh", "Uttarakhand", "Lakshman Jhula over the Ganga"),
    ("char-dham", "Char Dham", "Uttarakhand", "Kedarnath or Badrinath temple in the Himalayas (circuit hero)"),
    ("kedarnath", "Kedarnath", "Uttarakhand", "Kedarnath Temple with snow peaks behind"),
    ("badrinath", "Badrinath", "Uttarakhand", "Badrinath Temple with Neelkanth peak behind"),
    ("manali", "Manali", "Himachal Pradesh", "Snow peaks above Solang Valley"),
    ("himachal", "Himachal Pradesh", "Himachal Pradesh", "State hero: Dhauladhar range or Dharamshala"),
    ("kashmir", "Kashmir", "Jammu & Kashmir", "Dal Lake with shikaras"),
    ("tulip-garden", "Tulip Garden", "Jammu & Kashmir", "Tulip Garden Srinagar in bloom (spring)"),
    ("goa", "Goa", "Goa", "Palm-lined beach at sunset, or Basilica of Bom Jesus"),
    ("gujarat", "Gujarat", "Gujarat", "State hero: Dwarkadhish Temple or Sabarmati Riverfront"),
    ("dwarka", "Dwarka", "Gujarat", "Dwarkadhish Temple"),
    ("ahmedabad", "Ahmedabad", "Gujarat", "Sabarmati Riverfront or Sidi Saiyyed Mosque jali"),
    ("amritsar", "Amritsar", "Punjab", "Golden Temple reflected in the sarovar"),
    ("chandigarh", "Chandigarh", "Chandigarh", "Rock Garden or Capitol Complex"),
    ("haryana", "Haryana", "Haryana", "State hero: Kurukshetra Brahma Sarovar"),
    ("madhya-pradesh", "Madhya Pradesh", "Madhya Pradesh", "State hero: Khajuraho temples"),
    ("indore", "Indore", "Madhya Pradesh", "Rajwada Palace"),
    ("mumbai", "Mumbai", "Maharashtra", "Gateway of India at dusk"),
    ("bengaluru", "Bengaluru", "Karnataka", "Vidhana Soudha"),
    ("hyderabad", "Hyderabad", "Telangana", "Charminar"),
]


def forwards(apps, schema_editor):
    Destination = apps.get_model("enquiries", "Destination")
    for order, (slug, name, state, brief) in enumerate(DESTINATIONS):
        destination = Destination.objects.filter(name=name).first() or Destination(name=name)
        destination.slug = slug
        destination.state = state
        destination.photo_brief = brief
        destination.order = order
        destination.is_published = True
        destination.save()


class Migration(migrations.Migration):
    dependencies = [("enquiries", "0003_destination_photos")]
    operations = [migrations.RunPython(forwards, migrations.RunPython.noop)]
