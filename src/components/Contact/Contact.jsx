import { useState } from "react";
import { Container, Form } from "react-bootstrap";

const Contact = () => {
  const [status, setStatus] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    data.append("access_key", "YOUR_ACCESS_KEY");
    setStatus("Sending...");

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: data,
      });
      const result = await res.json();
      if (!result.success) throw new Error(result.message);
      setStatus("Message sent. Thank you!");
      form.reset();
    } catch {
      setStatus("Could not send. Please try again.");
    }
  };

  return (
    <Container data-aos="fade-up">
      <h2 className="timeline-title mb-4">Contact Me</h2>

      <div className="row g-4">
        <div className="col-12 col-lg-6">
          <Form className="contact-form" onSubmit={handleSubmit}>
            <Form.Control name="name" placeholder="Your name" required />
            <Form.Control name="email" type="email" placeholder="Your email" required />
            <Form.Control name="message" as="textarea" rows={4} placeholder="Your message" required />
            <button type="submit" className="contact-btn" disabled={status === "Sending..."}>
              Send Message
            </button>
            <p className="text-white mb-0" role="status">{status}</p>
          </Form>
        </div>

        <div className="col-12 col-lg-6">
          <iframe
            title="google-map-contact"
            className="contact-map"
            src="https://www.google.com/maps/embed?pb=..." // keep your full link
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </Container>
  );
};

export default Contact;