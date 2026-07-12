import {
  Globe,
  Smartphone,
  Cloud,
  BrainCircuit,
  ShieldCheck,
  LineChart,
} from "lucide-react";
import Card from "@/components/ui/Card";
import SectionWrapper from "@/components/ui/SectionWrapper";

export const services = [
  {
    id: "web-development",
    icon: Globe,
    title: "Web Development",
    description:
      "Custom, scalable web applications built with modern frameworks like React and Next.js.",
  },
  {
    id: "mobile-apps",
    icon: Smartphone,
    title: "Mobile App Development",
    description:
      "Native and cross-platform mobile apps for iOS and Android with seamless UX.",
  },
  {
    id: "cloud",
    icon: Cloud,
    title: "Cloud Solutions",
    description:
      "AWS, Azure, and GCP architecture, migration, and DevOps automation services.",
  },
  {
    id: "ai-ml",
    icon: BrainCircuit,
    title: "AI & Machine Learning",
    description:
      "Custom AI models, chatbots, and data-driven automation to power your business.",
  },
  {
    id: "cybersecurity",
    icon: ShieldCheck,
    title: "Cybersecurity",
    description:
      "Security audits, penetration testing, and compliance for your digital assets.",
  },
  {
    id: "consulting",
    icon: LineChart,
    title: "IT Consulting",
    description:
      "Strategic technology consulting to align your IT roadmap with business goals.",
  },
];

export default function ServicesGrid() {
  return (
    <SectionWrapper id="services" className="bg-gray-50">
      <div className="text-center mb-14">
        <h2 className="section-heading">Our Core Services</h2>
        <p className="section-subheading mx-auto">
          End-to-end technology solutions tailored to your business needs.
        </p>
      </div>
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((service) => (
          <Card
            key={service.id}
            icon={service.icon}
            title={service.title}
            description={service.description}
          />
        ))}
      </div>
    </SectionWrapper>
  );
}
