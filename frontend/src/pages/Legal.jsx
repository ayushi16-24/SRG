import { COMPANY_INFO } from "../data/srgCatalog.js";

function LegalPage({ eyebrow, title, subtitle, sections }) {
  return (
    <>
      <section className="sub-hero">
        <div className="wrap">
          <p className="eyebrow">{eyebrow}</p>
          <h1>{title}</h1>
          <p>{subtitle}</p>
        </div>
      </section>
      <section className="block ivory">
        <div className="wrap legal">
          {sections.map(([heading, body]) => (
            <div className="legal-card" key={heading}>
              <h3>{heading}</h3>
              <p style={{ color: "var(--charcoal)", margin: 0 }}>{body}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

export function PrivacyPolicy() {
  return (
    <LegalPage
      eyebrow="Legal & Compliance"
      title="Privacy Policy"
      subtitle="How SRG Holidays Pvt. Ltd. handles your enquiry, travel, and contact information."
      sections={[
        ["Information We Collect", "When you submit an enquiry or contact message, we collect the contact and trip details you provide, such as your name, mobile/WhatsApp number, email, pickup/drop locations, travel dates, and passenger count."],
        ["How We Use Your Information", "We use your details solely to confirm cab and package availability, prepare accurate quotes, coordinate chauffeur dispatch, and provide customer support."],
        ["Data Sharing", "Your trip details are shared only with authorized SRG Holidays staff and assigned transport/hospitality partners required to fulfill your confirmed booking."],
        ["Contact & Data Requests", `You may request correction or deletion of your contact records anytime by emailing ${COMPANY_INFO.email} or calling ${COMPANY_INFO.phone}.`],
      ]}
    />
  );
}

export function TermsAndConditions() {
  return (
    <LegalPage
      eyebrow="Legal & Compliance"
      title="Terms & Conditions"
      subtitle="Terms governing cab rentals, tour packages, and website enquiries with SRG Holidays Pvt. Ltd."
      sections={[
        ["Enquiries & Confirmation", "Submitting an online enquiry form requests availability and pricing. A booking is confirmed only after SRG Holidays verifies availability and issues written/WhatsApp confirmation."],
        ["Fares, Tolls & Taxes", "Outstation fares, minimum daily kilometer norms, night driver allowances, toll, state taxes, and parking terms are communicated clearly in each quote prior to booking."],
        ["Passenger Responsibility", "Travellers agree to share accurate pickup points, flight timings, and passenger counts so the right vehicle and chauffeur can be dispatched punctually."],
        ["Jurisdiction", "All services are coordinated by SRG Holidays Pvt. Ltd., Jaipur, Rajasthan, subject to applicable Indian laws and Jaipur jurisdiction."],
      ]}
    />
  );
}

export function RefundPolicy() {
  return (
    <LegalPage
      eyebrow="Legal & Compliance"
      title="Refund & Cancellation Policy"
      subtitle="Clear cancellation and refund guidelines for confirmed bookings."
      sections={[
        ["Website Enquiries", "Submitting an enquiry on this website carries zero fee or upfront charge."],
        ["Confirmed Bookings", "Cancellation and refund terms for confirmed cab rentals, airport transfers, or hotel tour packages depend on the advance notice window and partner hotel/supplier terms communicated at confirmation."],
        ["Refund Processing", `Eligible refunds are processed back to the original payment source after verification. For cancellation requests, contact ${COMPANY_INFO.email} or ${COMPANY_INFO.phone}.`],
      ]}
    />
  );
}

export function PaymentPolicy() {
  return (
    <LegalPage
      eyebrow="Payments & Billing"
      title="Payment Policy"
      subtitle="Authorized payment channels for SRG Holidays Pvt. Ltd."
      sections={[
        ["Official Payment Channels", `SRG Holidays Pvt. Ltd. accepts confirmed booking advances and balances via our official Razorpay payment desk (${COMPANY_INFO.razorpayUrl}), verified company UPI, or NEFT/IMPS bank transfers.`],
        ["No Hidden Charges", "Any advance requirement, balance schedule, toll/parking handling, and GST invoice details are shared transparently with you before payment."],
        ["Payment Verification", `Always verify payment receipts via ${COMPANY_INFO.email} or ${COMPANY_INFO.phone}.`],
      ]}
    />
  );
}

export function DisclaimerPage() {
  return (
    <LegalPage
      eyebrow="Legal Notice"
      title="Disclaimer"
      subtitle="General information notice for SRG Holidays Pvt. Ltd."
      sections={[
        ["Itinerary & Route Conditions", "Travel durations, highway routes, and sightseeing coverage may vary due to traffic, weather, mountain advisories (such as Char Dham or Himachal routes), or monument closure days."],
        ["Illustrative Photography", "Destination and vehicle photographs illustrate typical Indian locations and vehicle categories; exact vehicle allocation and seasonal scenery depend on confirmed booking availability."],
      ]}
    />
  );
}

export function BewareOfFraudsPage() {
  return (
    <LegalPage
      eyebrow="Traveller Safety Advisory"
      title="Beware of Frauds"
      subtitle="Protect yourself by booking and paying only through verified SRG Holidays Pvt. Ltd. channels."
      sections={[
        ["Verify Official Contacts", `SRG Holidays Pvt. Ltd. communicates officially only via ${COMPANY_INFO.phone}, ${COMPANY_INFO.altPhone}, and ${COMPANY_INFO.email} (website: srgholiday.com).`],
        ["Payment Safety", "Never transfer booking advances to unverified personal accounts or unknown numbers claiming to represent SRG Holidays without confirming on our official desk number."],
        ["Report Suspicious Activity", `If you receive any suspicious call or payment link, immediately verify with our Jaipur head office at ${COMPANY_INFO.phone} or ${COMPANY_INFO.email}.`],
      ]}
    />
  );
}
