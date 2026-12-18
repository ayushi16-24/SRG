import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import Layout from "./components/Layout.jsx";
import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";
import { BlogDetail, BlogList } from "./pages/Blog.jsx";
import Cabs from "./pages/Cabs.jsx";
import CityCab from "./pages/CityCab.jsx";
import AirportTransfers from "./pages/AirportTransfers.jsx";
import Services from "./pages/Services.jsx";
import Fleet from "./pages/Fleet.jsx";
import Destinations from "./pages/Destinations.jsx";
import Packages from "./pages/Packages.jsx";
import CorporateTravel from "./pages/CorporateTravel.jsx";
import WeddingTransport from "./pages/WeddingTransport.jsx";
import Contact from "./pages/Contact.jsx";
import Book from "./pages/Book.jsx";
import { DestinationDetail, PackageDetail } from "./pages/Detail.jsx";
import { CareersPage, FaqsPage, SitemapPage, TestimonialsPage, WhySRGPage } from "./pages/InfoPages.jsx";
import {
  BewareOfFraudsPage,
  DisclaimerPage,
  PaymentPolicy,
  PrivacyPolicy,
  RefundPolicy,
  TermsAndConditions,
} from "./pages/Legal.jsx";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="cabs" element={<Cabs />} />
          <Route path="cabs/:slug" element={<CityCab />} />
          <Route path="routes/:slug" element={<CityCab />} />
          <Route path="fleet" element={<Fleet />} />
          <Route path="services" element={<Services />} />
          <Route path="airport-transfers" element={<AirportTransfers />} />
          <Route path="corporate-travel" element={<CorporateTravel />} />
          <Route path="wedding-transportation" element={<WeddingTransport />} />
          <Route path="destinations" element={<Destinations />} />
          <Route path="destinations/:id" element={<DestinationDetail />} />
          <Route path="packages" element={<Packages />} />
          <Route path="packages/:id" element={<PackageDetail />} />
          <Route path="blog" element={<BlogList />} />
          <Route path="blog/:slug" element={<BlogDetail />} />
          <Route path="about" element={<About />} />
          <Route path="why-srg" element={<WhySRGPage />} />
          <Route path="testimonials" element={<TestimonialsPage />} />
          <Route path="careers" element={<CareersPage />} />
          <Route path="faqs" element={<FaqsPage />} />
          <Route path="contact" element={<Contact />} />
          <Route path="book" element={<Book />} />
          <Route path="privacy" element={<PrivacyPolicy />} />
          <Route path="terms" element={<TermsAndConditions />} />
          <Route path="refunds" element={<RefundPolicy />} />
          <Route path="payment-policy" element={<PaymentPolicy />} />
          <Route path="disclaimer" element={<DisclaimerPage />} />
          <Route path="beware-of-frauds" element={<BewareOfFraudsPage />} />
          <Route path="sitemap" element={<SitemapPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
