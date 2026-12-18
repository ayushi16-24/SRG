from pathlib import Path

from django.conf import settings
from django.conf.urls.static import static
from django.contrib import admin
from django.http import FileResponse, HttpResponse
from django.urls import include, path, re_path
from django.utils._os import safe_join
from django.views.static import serve


def serve_spa(request, resource=""):
    dist_dir = Path(settings.FRONTEND_DIST_DIR)
    if not dist_dir.exists():
        return HttpResponse(
            "Frontend build not found. Run `npm run build` in frontend/.",
            status=404,
            content_type="text/plain",
        )
    if resource:
        try:
            candidate = Path(safe_join(str(dist_dir), resource))
        except Exception:
            candidate = None
        if candidate and candidate.is_file():
            return serve(request, resource, document_root=str(dist_dir))
    index_file = dist_dir / "index.html"
    if index_file.is_file():
        return FileResponse(open(index_file, "rb"), content_type="text/html; charset=utf-8")
    return HttpResponse("index.html not found.", status=404, content_type="text/plain")


urlpatterns = [
    path("admin/", admin.site.urls),
    path("api/", include("enquiries.urls")),
] + static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)

# Serve built React frontend assets and SPA routes (must stay last)
urlpatterns += [
    re_path(r"^(?P<resource>.*)$", serve_spa),
]
