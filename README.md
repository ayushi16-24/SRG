# SRG Holidays website

Backend: Django + Django REST Framework + PostgreSQL. Frontend: React + Vite + React Router.

## Backend
    cd backend
    python -m venv .venv && source .venv/bin/activate
    pip install -r requirements.txt
    # set DJANGO_SECRET_KEY, DJANGO_DEBUG, POSTGRES_* (see .env.example)
    python manage.py migrate        # includes seed content for services, vehicles, destinations, FAQs
    python manage.py createsuperuser
    python manage.py runserver

Admin: /admin/. Manage services, vehicles, destinations, tour packages, testimonials and FAQs there,
and track enquiries and contact messages. Only items marked published appear on the site.

API (JSON): POST /api/enquiries/, POST /api/contact/, GET /api/services/, /api/vehicles/,
/api/destinations/, /api/packages/, /api/testimonials/, /api/faqs/. Enquiry creation is rate-limited (30/hour per IP).

## Frontend
    cd frontend
    npm install
    npm run dev        # proxies /api to 127.0.0.1:8000
    npm run build      # production build in dist/

## Pages
Home, Services, Fleet, Destinations, Packages, Contact, Book / Enquire.

## Not yet included
- Official SRG logo: save it from the site header into frontend/public/ and add it to the header.
- Photography for destinations, vehicles and hero (with alt text).
- Destination, package and service detail pages; corporate and wedding landing pages.
- Privacy Policy, Terms & Conditions, and Refund pages.
- Verified office address, business hours, and Google Maps embed.
- Tour packages: none are seeded, because no confirmed package details were available. Add them in admin.
- Testimonials: none are seeded. Add only verified customer reviews.
- Automated tests, deployment configuration, and the custom visual design direction.

## Destination photos
Destinations are listed in `docs/destination-photo-shot-list.csv` with the shot needed for each one.
Use authentic photos you have the right to use: SRG's own photos, a photographer's commission, or
images under a licence that allows commercial use with attribution. Do not copy images from other
websites. Name each file with its destination slug (for example `jaipur.jpg`), put the files in one
folder, and run:

    python manage.py attach_photos /path/to/photos

The command lists any destinations that still have no photo. Add the photo's credit and alt text in admin.
Uploaded photos are stored in `backend/media/`. In production, serve that folder from the web server.
