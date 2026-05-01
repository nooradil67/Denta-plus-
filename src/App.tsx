import { Routes, Route } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Home } from './pages/Home';
import { ServicePage, ServiceData } from './pages/ServicePage';

const bracesData: ServiceData = {
  title: "Braces & Aligners",
  seoTitle: "Best Braces in Islamabad | Orthodontic Treatment | Denta Plus",
  seoDescription: "Searching for the best braces in Islamabad? Denta Plus Oasis in G-13 offers affordable metal, ceramic, and clear aligners. Book a free consultation.",
  url: "https://app.url/braces-in-islamabad",
  slug: "braces-in-islamabad",
  heroImg: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&q=80&w=800",
  problem: "Crooked teeth affecting your confidence or bite?",
  solution: "Orthodontic treatment not only gives you a flawless smile but also improves your oral health and bite functionality.",
  procedure: [
    "Initial consultation and 3D scanning",
    "Tailored treatment plan discussion",
    "Application of braces or aligner delivery",
    "Monthly adjustment visits"
  ],
  benefits: [
    "Perfectly straight teeth",
    "Improved jaw alignment",
    "Boost in self-confidence",
    "Easier cleaning and oral hygiene"
  ],
  faqs: [
    { question: "How much do braces cost in Islamabad?", answer: "The cost varies starting from PKR 100k, depending on whether you choose metal, ceramic, or clear aligners. We offer flexible payment plans." },
    { question: "Are braces painful?", answer: "You may feel slight pressure for a few days after adjustments, but it is generally a comfortable process." }
  ],
  priceEst: "Free Consultation"
};

const rootCanalData: ServiceData = {
  title: "Root Canal Treatment",
  seoTitle: "Painless Root Canal Treatment Islamabad | Denta Plus Oasis",
  seoDescription: "Experiencing severe tooth pain? Get a painless root canal treatment in Islamabad (G-13). Expert endodontist, fast recovery. Book via WhatsApp.",
  url: "https://app.url/root-canal-treatment-islamabad",
  slug: "root-canal-treatment-islamabad",
  heroImg: "https://images.unsplash.com/photo-1590680426917-a006ef89ab10?auto=format&fit=crop&q=80&w=800",
  problem: "Severe tooth pain, sensitivity, or swelling?",
  solution: "A root canal saves your natural tooth by removing the infected pulp, relieving pain, and sealing it to prevent future issues.",
  procedure: [
    "Digital X-ray targeting the infection",
    "Local anesthesia for 100% painless experience",
    "Removal of infected pulp and cleaning",
    "Sealing the tooth and placing a crown"
  ],
  benefits: [
    "Immediate relief from severe pain",
    "Saves your natural tooth",
    "Prevents spread of infection",
    "Restores normal chewing function"
  ],
  faqs: [
    { question: "Is root canal treatment painful?", answer: "Not at all. With our modern anesthesia techniques, it feels no different than getting a routine filling." },
    { question: "How many sessions are required?", answer: "Most root canals can be completed in just one or two sessions depending on the infection." }
  ],
  priceEst: "PKR 15,000"
};

const whiteningData: ServiceData = {
  title: "Teeth Whitening",
  seoTitle: "Teeth Whitening Near Me | Best Dental Clinic in Islamabad",
  seoDescription: "Get a radiant smile instantly. Professional teeth whitening near me in G-13 Islamabad. Safe, effective, and affordable. Book now.",
  url: "https://app.url/teeth-whitening-near-me",
  slug: "teeth-whitening-near-me",
  heroImg: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=800",
  problem: "Yellow, stained, or discolored teeth?",
  solution: "Our professional laser teeth whitening treatment safely removes years of stains in just one 45-minute session.",
  procedure: [
    "Pre-whitening shade check and cleaning",
    "Application of protective gum barrier",
    "Application of professional whitening gel",
    "Laser activation to lift deep stains"
  ],
  benefits: [
    "Instant results in one session",
    "Safe for tooth enamel",
    "Removes tough coffee and smoking stains",
    "Massive boost in confidence"
  ],
  faqs: [
    { question: "How long does teeth whitening last?", answer: "Results can last from 6 months to 2 years, depending on your diet and smoking habits." },
    { question: "Will it make my teeth sensitive?", answer: "You might experience mild sensitivity for 24 hours, but we use premium products designed to minimize this." }
  ],
  priceEst: "PKR 20,000"
};

const implantData: ServiceData = {
  title: "Dental Implants",
  seoTitle: "Dental Implants in Islamabad | Permanent Tooth Replacement",
  seoDescription: "Missing teeth? Get premium dental implants in Islamabad. Natural-looking, permanent solution by expert implantologists at Denta Plus Oasis.",
  url: "https://app.url/dental-implants-islamabad",
  slug: "dental-implants-islamabad",
  heroImg: "https://images.unsplash.com/photo-1555239105-0210e75a6c0c?auto=format&fit=crop&q=80&w=800",
  problem: "Missing one or more teeth making it hard to chew or smile?",
  solution: "Dental implants are the absolute best, most natural-looking replacement for missing teeth. They look, feel, and function like real teeth.",
  procedure: [
    "Comprehensive 3D CBCT scan",
    "Surgical placement of titanium implant root",
    "Healing period (Osseointegration)",
    "Placement of custom ceramic crown"
  ],
  benefits: [
    "Permanent, lifelong solution",
    "Looks and functions exactly like natural teeth",
    "Prevents bone loss in the jaw",
    "Does not require altering adjacent teeth"
  ],
  faqs: [
    { question: "What is the success rate of implants?", answer: "Dental implants have a success rate of over 95%, making them the most reliable option." },
    { question: "How much does an implant cost?", answer: "Prices start from PKR 60,000 per implant, not including the crown. We offer premium Korean and Swiss implants." }
  ],
  priceEst: "PKR 60,000"
};

const scalingData: ServiceData = {
  title: "Scaling & Polishing",
  seoTitle: "Scaling and Polishing Islamabad | Prevent Gum Disease",
  seoDescription: "Professional scaling and polishing in Islamabad. Remove plaque, tartar, and bad breath. Best dental clinic in G-13.",
  url: "https://app.url/scaling-polishing-islamabad",
  slug: "scaling-polishing-islamabad",
  heroImg: "https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=800",
  problem: "Bleeding gums, tartar buildup, or bad breath?",
  solution: "Professional scaling and polishing removes hardened calculus that brushing cannot, preventing bone loss and keeping your breath fresh.",
  procedure: [
    "Ultrasonic scaling to remove hard tartar",
    "Deep cleaning of gum pockets",
    "Prophylactic polishing to remove surface stains",
    "Fluoride application (if necessary)"
  ],
  benefits: [
    "Prevents gum disease (gingivitis)",
    "Stops bad breath instantly",
    "Removes surface stains for a brighter smile",
    "Maintains overall systemic health"
  ],
  faqs: [
    { question: "How often should I get scaling done?", answer: "Dentists recommend a professional cleaning every 6 months to maintain optimal oral health." },
    { question: "Does scaling weaken teeth?", answer: "No, this is a common myth. Scaling removes harmful tartar that actually weakens the bone and gums. It does not harm enamel." }
  ],
  priceEst: "PKR 5,000"
};

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="braces-in-islamabad" element={<ServicePage data={bracesData} />} />
        <Route path="root-canal-treatment-islamabad" element={<ServicePage data={rootCanalData} />} />
        <Route path="teeth-whitening-near-me" element={<ServicePage data={whiteningData} />} />
        <Route path="dental-implants-islamabad" element={<ServicePage data={implantData} />} />
        <Route path="scaling-polishing-islamabad" element={<ServicePage data={scalingData} />} />
      </Route>
    </Routes>
  );
}
