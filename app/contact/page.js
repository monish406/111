import SectionWrapper from "@/components/ui/SectionWrapper";
import ContactForm from "@/components/sections/ContactForm";
import { Mail, Phone, MapPin } from "lucide-react";

export const metadata = {
  title: "Contact Us | NexoraTech Solutions",
  description:
    "Get in touch with NexoraTech Solutions to discuss your next software project.",
};

export default function ContactPage() {
  return (
    <SectionWrapper>
      <div className="text-center max-w-3xl mx-auto mb-14">
        <h1 className="section-heading">Get In Touch</h1>
        <p className="section-subheading mx-auto">
          Have a project in mind? Fill out the form below and our team will
          reach out within 24 hours.
        </p>
      </div>

      <div className="grid gap-12 lg:grid-cols-2 max-w-5xl mx-auto">
        <div className="rounded-2xl border border-gray-100 p-8 shadow-sm">
          <ContactForm />
        </div>

        <div className="space-y-8">
          <div className="flex gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10">
              <Mail className="text-primary" size={22} />
            </div>
            <div>
              <h3 className="font-semibold text-dark mb-1">Email</h3>
              <p className="text-gray-600">info@nexoratech.com</p>
            </div>
          </div>
          <div className="flex gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10">
              <Phone className="text-primary" size={22} />
            </div>
            <div>
              <h3 className="font-semibold text-dark mb-1">Phone</h3>
              <p className="text-gray-600">+91 98765 43210</p>
            </div>
          </div>
          <div className="flex gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10">
              <MapPin className="text-primary" size={22} />
            </div>
            <div>
              <h3 className="font-semibold text-dark mb-1">Office</h3>
              <p className="text-gray-600">
                123 Tech Park, Sector 21, Mumbai, Maharashtra, India
              </p>
            </div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
