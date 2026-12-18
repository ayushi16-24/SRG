import EnquiryForm from "../components/EnquiryForm.jsx";

export default function Book() {
  return (
    <>
      <section className="sub-hero">
        <div className="wrap">
          <p className="eyebrow">Book / Enquire</p>
          <h1>Plan Your Journey with SRG Holidays Pvt. Ltd.</h1>
          <p>
            Select your service category — Outstation Cab, Tour Package, Airport Transfer, Local Hourly Cab, Corporate Travel, or Wedding Transportation — and get a verified quote promptly.
          </p>
        </div>
      </section>
      <section className="block ivory">
        <div className="wrap" style={{ maxWidth: 920 }}>
          <EnquiryForm />
        </div>
      </section>
    </>
  );
}
