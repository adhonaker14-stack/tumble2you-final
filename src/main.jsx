import React from "react";
import ReactDOM from "react-dom/client";
import { motion } from "framer-motion";
import {
  Shirt,
  Truck,
  WashingMachine,
  Sparkles,
  Phone,
  Mail,
  MessageCircle,
  MapPin,
  Star,
  Heart,
  Clock,
  CheckCircle2,
} from "lucide-react";
import "./style.css";

const bookingLink =
  "https://docs.google.com/forms/d/e/1FAIpQLSdXF55c3mScFWGsZM0yxMT444RDsv4DDdz-A1TCXclPacNB5g/viewform";

function ButtonLink({ href, children, variant = "primary" }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={`button ${variant}`}>
      {children}
    </a>
  );
}

function App() {
  const services = [
    {
      name: "Standard Laundry & Linens",
      description:
        "Two bags washed, folded, picked up, and delivered back fresh and clean.",
      price: "$35",
      note: "Includes pickup + 2-day delivery",
      icon: WashingMachine,
    },
    {
      name: "Additional Bags",
      description: "Need more than two bags? Add extra bags to your order anytime.",
      price: "+ $15",
      note: "Per additional bag",
      icon: Shirt,
    },
    {
      name: "Commercial Laundry",
      description: "Laundry solutions for businesses, rentals, restaurants, and more.",
      price: "Custom",
      note: "Contact for pricing",
      icon: Truck,
    },
    {
      name: "Dry Cleaning",
      description: "We pick up your garments and take them to the dry cleaner for you.",
      price: "+ $20 fee",
      note: "Dry cleaner cost added separately",
      icon: Sparkles,
    },
    {
      name: "Weekly Subscription",
      description: "Weekly pickup and delivery service with reusable laundry bags included.",
      price: "$32",
      note: "Two bags weekly + $15 extra bags",
      icon: Heart,
    },
    {
      name: "Twice Weekly Subscription",
      description: "Two pickups and deliveries every week for busy schedules.",
      price: "$60",
      note: "Four bags weekly included",
      icon: Heart,
    },
    {
      name: "Bi-Weekly Subscription",
      description: "Laundry pickup and delivery every two weeks.",
      price: "$65",
      note: "Four bags included",
      icon: Heart,
    },
  ];

  return (
    <main className="site">
      <section className="hero">
        <div className="blob blob-one" />
        <div className="blob blob-two" />
        <div className="dot-grid" />

        <nav className="nav">
          <div className="brand">
            <div className="logo-small-wrap">
              <img src="/logo.png" alt="Tumble2You logo" className="logo-small" />
            </div>
            <div>
              <p className="brand-name">Tumble2You</p>
              <p className="brand-subtitle">Wash • Fold • Deliver</p>
            </div>
          </div>
          <ButtonLink href={bookingLink}>Book Now</ButtonLink>
        </nav>

        <div className="hero-grid">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="hero-copy"
          >
            <div className="pill"><Sparkles size={16} /> Cute, clean laundry service in Roanoke</div>
            <div className="hero-title-block">
              <p className="pink-pill"><Heart size={16} fill="#f9a8d4" /> Laundry made easy</p>
              <h1>Take a load off.</h1>
              <p className="hero-text">
                Tumble2You picks up your laundry, washes and folds it with care,
                and delivers it back fresh, clean, and ready to put away.
              </p>
            </div>
            <div className="button-row">
              <ButtonLink href={bookingLink}>Schedule Pickup</ButtonLink>
              <a className="button secondary" href="#pricing">See Pricing</a>
            </div>
            <div className="feature-grid">
              {[
                [WashingMachine, "Wash", "Handled with care"],
                [Shirt, "Fold", "Neat and ready"],
                [Truck, "Deliver", "Back to your door"],
              ].map(([Icon, title, text]) => (
                <div className="feature-card" key={title}>
                  <Icon size={30} />
                  <p>{title}</p>
                  <span>{text}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="hero-logo-card-wrap"
          >
            <div className="floating-heart"><Heart size={32} fill="#bfdbfe" /></div>
            <div className="floating-sparkle"><Sparkles size={32} /></div>
            <div className="hero-logo-card">
              <div className="logo-stage">
                <div className="logo-glow-one" />
                <div className="logo-glow-two" />
                <div className="big-logo-wrap">
                  <img src="/logo.png" alt="Tumble2You logo" className="big-logo" />
                </div>
                <div className="tag-row"><span>Wash</span><span>Fold</span><span>Deliver</span></div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section id="pricing" className="section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Pricing & Services</p>
            <h2>Fresh laundry, simple pricing</h2>
          </div>
          <p>Pickup, washing, folding, and two-day delivery included with every standard order.</p>
        </div>

        <div className="notice-card">
          <h3>First order note</h3>
          <p>
            For your first order, bags can be left on your porch in tall kitchen trash bags, about 13 gallons.
            Please avoid hampers or hangers because they can break in transit. When your order is dropped off,
            it will be returned clean, folded, fresh, and in a clean bag.
          </p>
        </div>

        <div className="service-list">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <div className="service-card" key={service.name}>
                <div className="service-icon"><Icon size={34} /></div>
                <div className="service-info"><h3>{service.name}</h3><p>{service.description}</p></div>
                <div className="price-box"><p>{service.price}</p><span>{service.note}</span></div>
              </div>
            );
          })}
        </div>

        <div className="delivery-note">
          <p><strong>Need it faster?</strong> Next-day delivery is available for an added $7.95 delivery fee.</p>
        </div>
      </section>

      <section className="about-section">
        <div className="about-card">
          <div className="about-photo-wrap">
            <img src="/owners.jpg" alt="Madison Daniel and Darby Fouch" className="about-photo" />
          </div>
          <div className="about-copy">
            <p className="eyebrow">About Us</p>
            <h2>We’re Madison & Darby.</h2>
            <h3>Local to Roanoke. Here to help.</h3>
            <p>
              We’re Madison Daniel and Darby Fouch, two Virginia Tech graduates who grew up in the
              Botetourt and Roanoke area and attended Lord Botetourt High School.
            </p>
            <p>
              We started Tumble2You because we know how busy life gets. Laundry should be the last
              thing on your list, not something that adds more stress to your day.
            </p>
            <p>
              Our goal is to make laundry simple and convenient with reliable pickup, careful washing,
              neat folding, and on-time delivery every single time.
            </p>
            <p>
              We’re proud to be a local business serving the community we grew up in and love.
              Thank you for supporting small business!
            </p>
          </div>
        </div>
      </section>

      <section className="how-section">
        <div className="how-card">
          <div>
            <p className="eyebrow light">How it works</p>
            <h2>Laundry day, without losing your day.</h2>
            <p>Three easy steps from pickup to fresh folded delivery.</p>
          </div>
          <div className="steps">
            {[
              [Clock, "Book your pickup", "Schedule service using our booking form."],
              [WashingMachine, "We wash and fold", "Your laundry is cleaned carefully and professionally."],
              [CheckCircle2, "Delivered back to you", "Fresh laundry returned clean, folded, and ready."],
            ].map(([Icon, title, text]) => (
              <div className="step" key={title}>
                <div className="step-icon"><Icon size={24} /></div>
                <div><h3>{title}</h3><p>{text}</p></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="contact-section">
        <div className="contact-card">
          <div className="contact-title"><Star size={30} fill="#dbeafe" /><h2>Contact Tumble2You</h2></div>
          <div className="contact-list">
            <p><Phone size={20} /> (540) 580-5494</p>
            <p><Mail size={20} /> darbyf23@vt.edu</p>
            <p><MessageCircle size={20} /> Facebook Messenger</p>
            <p><MapPin size={20} /> Based out of Roanoke, Virginia</p>
          </div>
        </div>
        <div className="cta-card">
          <h2>Ready to take a load off?</h2>
          <p>Schedule a pickup and let Tumble2You handle laundry from start to finish.</p>
          <ButtonLink href={bookingLink} variant="white">Contact Now</ButtonLink>
        </div>
      </section>
    </main>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
