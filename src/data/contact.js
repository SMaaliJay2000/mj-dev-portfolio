import { Mail, Phone, MapPin } from "lucide-react";

export const contactInfo = [
  {
    icon: Mail,
    label: "Email",
    value: "mjayawardhana19240@gmail.com",
    href: "mailto:mjayawardhana19240@gmail.com",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+94 703578796",
    href: "tel:+94703578796",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Mawanella, Sri Lanka",
    href: "#",
  },
];

export const contactContent = {
  eyebrow: "Get In Touch",
  heading: { text: "Let's build", highlight: "something great." },
  intro:
    "Have a project in mind? I'd love to hear about it. Send me a message and let's discuss how we can work together.",
  form: {
    nameLabel: "Name",
    namePlaceholder: "Your name...",
    emailLabel: "Email",
    emailPlaceholder: "your@email.com",
    messageLabel: "Message",
    messagePlaceholder: "Your message...",
    submitLabel: "Send Message",
    submitLoadingLabel: "Sending...",
  },
  successMessage: "Message sent successfully! I'll get back to you soon.",
  errorFallbackMessage: "Failed to send message. Please try again later.",
  statusMessageDurationMs: 5000,
  infoCardHeading: "Contact Information",
  availability: {
    heading: "Currently Available",
    body: "I'm currently open to new opportunities and exciting projects. Whether you need a full-time engineer or a freelance consultant, let's talk!",
  },
};
