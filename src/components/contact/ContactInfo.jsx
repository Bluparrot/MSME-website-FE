import { Clock3, Mail, MapPin, Phone } from "lucide-react";
import { contactInfoData } from "../../data/contactData";

const icons = {
  clock: Clock3,
  mail: Mail,
  map: MapPin,
  phone: Phone,
};

function ContactInfo() {
  return (
    <section className="contact-page-info-wrap">
      <div className="container contact-page-info">
        {contactInfoData.map((item) => {
          const Icon = icons[item.icon] || MapPin;

          return (
            <article key={item.title} className="contact-page-info-card">
              <span className="contact-page-info-icon" aria-hidden="true">
                <Icon size={14} />
              </span>
              <h3>{item.title}</h3>
              {item.lines.map((line) => (
                <p key={`${item.title}-${line}`}>{line}</p>
              ))}
            </article>
          );
        })}
      </div>
    </section>
  );
}

export default ContactInfo;
