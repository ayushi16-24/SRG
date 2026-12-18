import os

from django.core.files import File
from django.core.management.base import BaseCommand, CommandError
from django.db.models import Q

from enquiries.models import Destination

IMAGE_EXTENSIONS = {".jpg", ".jpeg", ".png", ".webp"}


class Command(BaseCommand):
    help = (
        "Attach destination photos from a folder. Each file is matched to a destination "
        "by its name, e.g. jaipur.jpg for the destination with slug 'jaipur'. "
        "Lists destinations that still have no photo."
    )

    def add_arguments(self, parser):
        parser.add_argument("folder", help="Folder containing the photo files.")

    def handle(self, *args, **options):
        folder = options["folder"]
        if not os.path.isdir(folder):
            raise CommandError(f"Folder not found: {folder}")

        attached, unmatched = 0, []
        for filename in sorted(os.listdir(folder)):
            slug, ext = os.path.splitext(filename)
            if ext.lower() not in IMAGE_EXTENSIONS:
                continue
            destination = Destination.objects.filter(slug=slug).first()
            if destination is None:
                unmatched.append(filename)
                continue
            with open(os.path.join(folder, filename), "rb") as handle:
                destination.photo.save(filename, File(handle), save=True)
            attached += 1
            self.stdout.write(f"Attached {filename} to {destination.name}")

        self.stdout.write(self.style.SUCCESS(f"Attached {attached} photo(s)."))
        if unmatched:
            self.stdout.write(self.style.WARNING("No destination matches: " + ", ".join(unmatched)))

        missing = Destination.objects.filter(is_published=True).filter(Q(photo="") | Q(photo__isnull=True))
        self.stdout.write(f"Published destinations still without a photo: {missing.count()}")
        for destination in missing.order_by("order", "name"):
            self.stdout.write(f"  - {destination.slug or destination.name}")
