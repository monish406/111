import SectionWrapper from "@/components/ui/SectionWrapper";
import ServicesGrid, { services } from "@/components/sections/ServicesGrid";
import CTA from "@/components/sections/CTA";

export const metadata = {
  title: "Services | NexoraTech Solutions",
  description:
    "Explore our IT services: web development, mobile apps, cloud solutions, AI & ML, cybersecurity, and consulting.",
};

export default function ServicesPage() {
  return (
    <>
      <SectionWrapper className="bg-gray-50">
        <div className="text-center max-w-3xl mx-auto">
          <h1 className="section-heading">Our Services</h1>
          <p className="section-subheading mx-auto">
            Comprehensive software engineering and IT consulting services
            designed to accelerate your digital growth.
          </p>
        </div>
      </SectionWrapper>

      <ServicesGrid />

      <SectionWrapper>
        <div className="space-y-16">
          {services.map((service, idx) => (
            <div
              key={service.id}
              id={service.id}
              className={`grid gap-10 md:grid-cols-2 items-center ${
                idx % 2 === 1 ? "md:[&>*:first-child]:order-2" : ""
              }`}
            >
              <div>
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                  <service.icon className="text-primary" size={24} />
                </div>
                <h2 className="text-2xl font-bold text-dark mb-3">{service.title}</h2>
                <p className="text-gray-600 mb-4">{service.description}</p>
                <ul className="space-y-2 text-gray-600 list-disc list-inside">
                  <li>Dedicated engineering team</li>
                  <li>Agile delivery with weekly sprints</li>
                  <li>Post-launch support & maintenance</li>
                </ul>
              </div>
              <div className="rounded-2xl bg-gray-100 h-56 flex items-center justify-center text-gray-400">
                {service.title} Illustration
              </div>
            </div>
          ))}
        </div>
      </SectionWrapper>

      <CTA />
    </>
  );
}
