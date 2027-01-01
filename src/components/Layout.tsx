import { Outlet } from "react-router-dom";
import NavbarSealCorner from "@/components/navbars/NavbarSealCorner";
import FooterPlumPhone from "@/components/sections/footer/FooterPlumPhone";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="outline" data-card="frame" data-pattern="none">
      <header data-webild-section="Header">
        <NavbarSealCorner
          brand="Kanksha Embroidery & Tailoring"
          cta={{
            text: "Enquire now",
            href: "#contact-plum-form"
          }}
        />
      </header>
      <main className="flex-grow" data-button="outline" data-card="frame" data-pattern="none">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" id="footer" data-section="footer">
        <FooterPlumPhone
          brand="Kanksha Embroidery & Tailoring"
          phone="+00 000 000 000"
          email="hello@example.com"
          address={[]}
          columns={[
            {
              title: "Navigation",
              links: [
                {
                  text: "About",
                  href: "#about"
                },
                {
                  text: "Gallery",
                  href: "#gallery"
                },
                {
                  text: "Services",
                  href: "#services"
                },
                {
                  text: "Tailoring & pico",
                  href: "#statement"
                }
              ]
            },
            {
              title: "Contact",
              links: [
                {
                  text: "WhatsApp",
                  href: "https://wa.me/placeholder"
                },
                {
                  text: "Directions",
                  href: "https://maps.google.com"
                },
                {
                  text: "Enquiry",
                  href: "#contact-plum-form"
                }
              ]
            },
            {
              title: "Support",
              links: [
                {
                  text: "Privacy policy",
                  href: "#"
                },
                {
                  text: "Terms of service",
                  href: "#"
                }
              ]
            }
          ]}
          legal="© 2027 Kanksha Embroidery & Tailoring. All rights reserved."
          toTopText="To top"
        />
      </footer>
    </div>
  );
}
