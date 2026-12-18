from django.urls import path
from . import views

urlpatterns = [
    path("enquiries/", views.EnquiryCreateView.as_view(), name="enquiry-create"),
    path("contact/", views.ContactCreateView.as_view(), name="contact-create"),
    path("slides/", views.HomepageSlideList.as_view(), name="slides"),
    path("services/", views.ServiceList.as_view(), name="services"),
    path("vehicles/", views.VehicleList.as_view(), name="vehicles"),
    path("destinations/", views.DestinationList.as_view(), name="destinations"),
    path("destinations/<str:pk>/", views.DestinationDetail.as_view(), name="destination-detail"),
    path("packages/", views.TourPackageList.as_view(), name="packages"),
    path("packages/<str:pk>/", views.TourPackageDetail.as_view(), name="package-detail"),
    path("routes/", views.CabRouteList.as_view(), name="routes"),
    path("routes/<slug:slug>/", views.CabRouteDetail.as_view(), name="route-detail"),
    path("airports/", views.AirportServiceList.as_view(), name="airports"),
    path("blogs/", views.BlogPostList.as_view(), name="blogs"),
    path("blogs/<slug:slug>/", views.BlogPostDetail.as_view(), name="blog-detail"),
    path("testimonials/", views.TestimonialList.as_view(), name="testimonials"),
    path("faqs/", views.FAQList.as_view(), name="faqs"),
]
