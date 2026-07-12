import SectionWrapper from "@/components/ui/SectionWrapper";
import CTA from "@/components/sections/CTA";

export const metadata = {
  title: "Portfolio | NexoraTech Solutions",
  description:
    "Browse case studies and projects delivered by NexoraTech Solutions across fintech, healthtech, and e-commerce.",
};

const projects = [
  {
    title: "FinEdge Banking Platform",
    category: "Fintech · Web App",
    description:
      "A secure, real-time digital banking platform serving 200K+ users.",
  },
  {
    title: "HealthSync Patient Portal",
    category: "Healthtech · Cloud",
    description:
      "HIPAA-compliant patient management system with telehealth integration.",
  },
  {
    title: "ShopSwift Marketplace",
    category: "E-commerce · Mobile",
    description:
      "Cross-platform shopping app with AI-powered product recommendations.",
  },
  {
    title: "LogiTrack Fleet Management",
    category: "Logistics · IoT",
    description:
      "Real-time fleet tracking dashboard integrated with IoT sensors.",
  },
  {
    title: "EduLearn LMS",
    category: "EdTech · SaaS",
    description:
      "Scalable learning management system used by 50+ institutions.",
  },
  {
    title: "PropVantage CRM",
    category: "Real Estate · SaaS",
    description:
      "Custom CRM automating lead management for real estate agencies.",
  },
];

export default function PortfolioPage() {
  return (
    <>
      <SectionWrapper className="bg-gray-50">
        <div className="text-center max-w-3xl mx-auto">
          <h1 className="section-heading">Our Portfolio</h1>
          <p className="section-subheading mx-auto">
            A selection of products we&apos;ve designed, built, and scaled for
            our clients.
          </p>
        </div>
      </SectionWrapper>

      <SectionWrapper>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <div
              key={project.title}
              className="rounded-2xl border border-gray-100 overflow-hidden shadow-sm hover:shadow-lg transition"
            >
              <div className="h-40 bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center text-primary font-semibold">
                {project.title}
              </div>
              <div className="p-6">
                <p className="text-xs font-semibold text-primary mb-2 uppercase tracking-wide">
                  {project.category}
                </p>
                <h3 className="text-lg font-semibold text-dark mb-2">
                  {project.title}
                </h3>
                <p className="text-gray-600 text-sm">{project.description}</p>
              </div>
            </div>
          ))}
        </div>
      </SectionWrapper>

      <CTA />
    </>
  );
}
