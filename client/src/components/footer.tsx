const footerLinks = {
  quickLinks: [
    { name: "Attractions", href: "#attractions" },
    { name: "Culture", href: "#culture" },
    { name: "Wildlife", href: "#wildlife" },
    { name: "Festivals", href: "#festivals" }
  ],
  travelInfo: [
    { name: "How to Reach", href: "#" },
    { name: "Accommodation", href: "#" },
    { name: "Travel Packages", href: "#" },
    { name: "Travel Guidelines", href: "#" }
  ],
  social: [
    { icon: "fab fa-facebook-f", href: "#" },
    { icon: "fab fa-instagram", href: "#" },
    { icon: "fab fa-twitter", href: "#" },
    { icon: "fab fa-youtube", href: "#" }
  ]
};

const contactDetails = [
  { icon: "fas fa-map-marker-alt", text: "Tourism Bhawan, Ranchi, Jharkhand" },
  { icon: "fas fa-phone", text: "+91 1800-XXX-XXXX" },
  { icon: "fas fa-envelope", text: "info@jharkhandtourism.gov.in" }
];

export function Footer() {
  const scrollToSection = (href: string) => {
    if (href.startsWith("#")) {
      const element = document.getElementById(href.substring(1));
      if (element) {
        const offset = 80;
        const elementPosition = element.offsetTop - offset;
        window.scrollTo({
          top: elementPosition,
          behavior: "smooth",
        });
      }
    }
  };

  return (
    <footer className="bg-card border-t border-border py-16" data-testid="footer">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div data-testid="footer-brand">
            <div className="flex items-center space-x-2 mb-6">
              <i className="fas fa-mountain text-2xl text-primary"></i>
              <span className="text-xl font-bold font-serif">Jharkhand Tourism</span>
            </div>
            <p className="text-muted-foreground mb-4">
              Discover the pristine beauty and rich cultural heritage of Jharkhand - the Land of Forests.
            </p>
            <div className="flex space-x-4">
              {footerLinks.social.map((social, index) => (
                <a 
                  key={index}
                  href={social.href} 
                  className="w-10 h-10 bg-primary/20 hover:bg-primary hover:text-primary-foreground rounded-lg flex items-center justify-center transition-colors"
                  data-testid={`social-${social.icon.split('-').pop()}`}
                >
                  <i className={social.icon}></i>
                </a>
              ))}
            </div>
          </div>
          
          {/* Quick Links */}
          <div data-testid="footer-quick-links">
            <h4 className="text-lg font-bold mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {footerLinks.quickLinks.map((link, index) => (
                <li key={index}>
                  <button 
                    onClick={() => scrollToSection(link.href)}
                    className="text-muted-foreground hover:text-primary transition-colors text-left"
                    data-testid={`quick-link-${link.name.toLowerCase().replace(/\s+/g, '-')}`}
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>
          
          {/* Travel Info */}
          <div data-testid="footer-travel-info">
            <h4 className="text-lg font-bold mb-6">Travel Info</h4>
            <ul className="space-y-3">
              {footerLinks.travelInfo.map((link, index) => (
                <li key={index}>
                  <a 
                    href={link.href} 
                    className="text-muted-foreground hover:text-primary transition-colors"
                    data-testid={`travel-info-${link.name.toLowerCase().replace(/\s+/g, '-')}`}
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          
          {/* Contact */}
          <div data-testid="footer-contact">
            <h4 className="text-lg font-bold mb-6">Contact</h4>
            <div className="space-y-3">
              {contactDetails.map((contact, index) => (
                <p 
                  key={index}
                  className="text-muted-foreground flex items-center gap-2"
                  data-testid={`contact-${contact.icon.split('-').pop()}`}
                >
                  <i className={`${contact.icon} text-primary`}></i>
                  {contact.text}
                </p>
              ))}
            </div>
          </div>
        </div>
        
        <div className="border-t border-border mt-12 pt-8 text-center" data-testid="footer-bottom">
          <p className="text-muted-foreground">
            © 2024 Jharkhand Tourism Board. All rights reserved. | 
            <a href="#" className="text-primary hover:underline"> Privacy Policy</a> | 
            <a href="#" className="text-primary hover:underline"> Terms of Service</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
