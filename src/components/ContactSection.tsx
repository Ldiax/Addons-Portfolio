import { Mail, MessageCircle, ExternalLink } from "lucide-react";

interface ContactLink {
  id: string;
  icon: React.ReactNode;
  label: string;
  value: string;
  href: string;
}

const contactLinks: ContactLink[] = [
  {
    id: "discord",
    icon: <MessageCircle className="w-6 h-6" />,
    label: "Discord",
    value: "@Ldiax",
    href: "https://discord.com",
  },
  {
    id: "email",
    icon: <Mail className="w-6 h-6" />,
    label: "Email",
    value: "lucasdquadros055@gmail.com",
    href: "lucasdquadros055@gmail.com",
  },
];

const ContactSection = () => {
  return (
    <section id="contact" className="py-20 md:py-28">
      <div className="container mx-auto px-4">
        {/* Section header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Get in <span className="text-primary">Touch</span>
          </h2>
          <p className="text-muted-foreground max-w-lg mx-auto">
            Have a project in mind or just want to say hi? Feel free to reach
            out through any of these platforms.
          </p>
        </div>

        {/* Contact links grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl mx-auto">
          {contactLinks.map((contact) => (
            <a
              key={contact.id}
              href={contact.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group p-6 rounded-xl bg-card border border-border/50 hover:border-primary/50 transition-all duration-300 hover:glow-primary"
            >
              <div className="flex flex-col items-center text-center gap-3">
                <div className="p-3 rounded-full bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  {contact.icon}
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-1">
                    {contact.label}
                  </p>
                  <p className="font-medium text-foreground group-hover:text-primary transition-colors flex items-center gap-1 justify-center">
                    {contact.value}
                    <ExternalLink className="w-3 h-3 opacity-0 group-hover:opacity-50 transition-opacity" />
                  </p>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
