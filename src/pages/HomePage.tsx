import HeroArchPoster from "@/components/sections/hero/HeroArchPoster";
import AboutArchCurve from "@/components/sections/about/AboutArchCurve";
import GalleryWindowMerge from "@/components/sections/gallery/GalleryWindowMerge";
import ServicesNightList from "@/components/sections/features/ServicesNightList";
import StatementPlusConcept from "@/components/sections/statement/StatementPlusConcept";
import TestimonialPhotoQuote from "@/components/sections/testimonial/TestimonialPhotoQuote";
import ContactPlumForm from "@/components/sections/contact/ContactPlumForm";

export default function HomePage() {
  return (
    <>
      <div id="hero" data-webild-section="HeroArchPoster" data-webild-section-id="HeroArchPoster-1" data-section="hero" className="contents" data-scene>
        <HeroArchPoster
          title="Kanksha Tailoring"
          script="Embroidery"
          labelLeft="Custom embroidery"
          labelRight="and blouse tailoring"
          marquee={[
            "Bridal blouses",
            "Computer embroidery",
            "Saree finishing"
          ]}
          imageSrc="https://img.b2bpic.net/free-photo/fabric-texture-background_1385-1381.jpg?_wi=1"
          imageAlt="floral embroidery on fabric"
          cta={{
            text: "WhatsApp enquiry",
            href: "#contact-plum-form"
          }}
        />
      </div>

      <div id="about" data-webild-section="AboutArchCurve" data-webild-section-id="AboutArchCurve-1" data-section="about">
        <AboutArchCurve
          title="Built on fine stitching"
          label="About our embroidery and tailoring shop"
          placeTitle="Made to fit"
          description="Kanksha Embroidery & Tailoring combines artisanal thread work, precise measurements, and clean finishing so every festive and everyday Indian garment drapes comfortably."
          note="Clean seams, lasting finish"
          items={[
            {
              imageSrc: "https://img.b2bpic.net/free-photo/spool-white-threads-scissors-workdesk_23-2147874979.jpg",
              imageAlt: "Spool of white threads and scissors on workdesk"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/fabric-background-with-floral-pattern_1385-1976.jpg",
              imageAlt: "Fabric background with floral pattern"
            }
          ]}
        />
      </div>

      <div id="gallery" data-webild-section="GalleryWindowMerge" data-webild-section-id="GalleryWindowMerge-1" data-section="gallery" data-scene data-gallery>
        <GalleryWindowMerge
          word="EMBROIDERY"
          quote="Every machine embroidery stitch is set to match your silk and blouse cut."
          credit="Grace Bennett, boutique founder"
          imageSrc="https://img.b2bpic.net/free-photo/sewing-supplies-around-colorful-threads_23-2147930240.jpg"
          imageAlt="Sewing supplies around colorful threads"
          items={[
            {
              title: "Floral motifs",
              imageSrc: "https://img.b2bpic.net/free-photo/handmade-embroidery-folk-arts-crafts_469670-10.jpg",
              imageAlt: "Handmade embroidery folk arts and crafts"
            },
            {
              title: "Bridal work",
              imageSrc: "https://img.b2bpic.net/free-photo/closeup-shot-female-trying-beautiful-handmade-wedding-dress_181624-15279.jpg",
              imageAlt: "Closeup shot of a female trying on a beautiful handmade wedding dress"
            },
            {
              title: "Geometric lines",
              imageSrc: "https://img.b2bpic.net/free-photo/fabric-texture-background_1385-1213.jpg",
              imageAlt: "Fabric texture for the background"
            },
            {
              title: "Zardosi accents",
              imageSrc: "https://img.b2bpic.net/free-photo/close-up-red-sparks-glitter_23-2149224055.jpg",
              imageAlt: "Close up on red sparks and glitter"
            },
            {
              title: "Subtle borders",
              imageSrc: "https://img.b2bpic.net/free-photo/textile-material-fine-mesh_23-2148066677.jpg",
              imageAlt: "Textile material in fine mesh"
            },
            {
              title: "Festive thread work",
              imageSrc: "https://img.b2bpic.net/free-photo/capturing-mexican-colors-with-colorful-flowers_23-2149673023.jpg",
              imageAlt: "Capturing the mexican colors with colorful flowers"
            },
            {
              title: "Custom motifs",
              imageSrc: "https://img.b2bpic.net/free-photo/young-adult-reusing-fabric-material_23-2149400717.jpg",
              imageAlt: "Young adult reusing fabric material"
            }
          ]}
        />
      </div>

      <div id="services" data-webild-section="ServicesNightList" data-webild-section-id="ServicesNightList-1" data-section="services" data-scene>
        <ServicesNightList
          items={[
            {
              title: "Back-design patterns",
              description: "Shaped back cuts framed with neat embroidery borders.",
              imageSrc: "https://img.b2bpic.net/free-photo/fabric-texture-background_1385-1381.jpg?_wi=2",
              imageAlt: "floral embroidery on fabric"
            },
            {
              title: "Saree blouses",
              description: "Timeless necklines and sleeve lengths for silk and cotton sarees.",
              imageSrc: "https://img.b2bpic.net/free-photo/young-indian-woman-wearing-sari_23-2149400877.jpg",
              imageAlt: "woman wearing traditional indian saree"
            },
            {
              title: "Modern silhouettes",
              description: "Contemporary cuts suited to fusion drapes and party wear.",
              imageSrc: "https://img.b2bpic.net/free-photo/cheerful-traditional-indian-woman-white-background-studio-shot_1157-48164.jpg",
              imageAlt: "indian woman in traditional dress"
            },
            {
              title: "High-neck cuts",
              description: "Structured collars and closed backs shaped for poised festive drapes.",
              imageSrc: "https://img.b2bpic.net/free-photo/handmade-embroidery-folk-arts-crafts_469670-41.jpg",
              imageAlt: "floral embroidery on fabric"
            },
            {
              title: "Sleeve designs",
              description: "Elbow, puff, and short sleeves tailored to your arm measurements.",
              imageSrc: "https://img.b2bpic.net/free-photo/woman-creates-clothing-patterns-mannequin_197531-24026.jpg",
              imageAlt: "hands pinning fabric to mannequin"
            }
          ]}
          imageSrc="https://img.b2bpic.net/free-photo/floral-pink-decorated-border-watercolor-illustration-red-background_53876-104061.jpg"
          imageAlt="Floral pink decorated border watercolor illustration on red background"
          cta={{
            text: "Enquire now",
            href: "#contact-plum-form"
          }}
        />
      </div>

      <div id="statement" data-webild-section="StatementPlusConcept" data-webild-section-id="StatementPlusConcept-1" data-section="statement">
        <StatementPlusConcept
          label="Services"
          title="Tailoring, pico, and stitching for garments finished with neat edges under one roof"
          description="Custom stitching for blouses, suits, and dresses, clean pico and overlock finishing for sarees and dupattas, and tailored alterations for lasting fit."
        />
      </div>

      <div id="testimonial" data-webild-section="TestimonialPhotoQuote" data-webild-section-id="TestimonialPhotoQuote-1" data-section="testimonial" data-scene>
        <TestimonialPhotoQuote
          items={[
            {
              quote: "[Replace with a real customer review sharing their blouse tailoring or embroidery experience.]",
              name: "[Customer Name 1]",
              role: "Blouse Tailoring Client"
            },
            {
              quote: "[Replace with a real customer review about saree pico, overlock, or custom stitching.]",
              name: "[Customer Name 2]",
              role: "Embroidery & Saree Client"
            }
          ]}
          imageSrc="https://img.b2bpic.net/free-photo/close-up-fabric-texture_23-2151872067.jpg"
          imageAlt="Close up on fabric texture"
          ariaLabel="Customer testimonials"
        />
      </div>

      <div id="contact-plum-form" data-webild-section="ContactPlumForm" data-webild-section-id="ContactPlumForm-1" data-section="contact-plum-form">
        <ContactPlumForm
          title="Send an enquiry"
          script="namaste"
          options={[
            "Computer embroidery",
            "Custom blouse tailoring",
            "Pico and stitching",
            "Alterations and finishing"
          ]}
          submitText="Send enquiry"
          labels={{
            name: "Name",
            email: "Email",
            enquiry: "Enquiry",
            message: "Message",
            sending: "Sending",
            sent: "Sent",
            error: "Not sent, please try again",
            thanks: "Thank you. We will review your enquiry and reply soon."
          }}
        />
      </div>
    </>
  );
}
