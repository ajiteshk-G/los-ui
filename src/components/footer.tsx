import { Mail, Phone, MapPin } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-muted py-8 mt-auto">
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 text-muted-foreground">
        <div>
          <h3 className="text-lg font-semibold text-foreground mb-4">Contact Us</h3>
          <ul className="space-y-2">
            <li className="flex items-center gap-2">
              <Mail className="h-4 w-4" />
              <a href="mailto:support@cymbalbank.com" className="hover:text-primary">support@cymbalbank.com</a>
            </li>
            <li className="flex items-center gap-2">
              <Phone className="h-4 w-4" />
              <a href="tel:+1234567890" className="hover:text-primary">+1 (234) 567-890</a>
            </li>
            <li className="flex items-center gap-2">
              <MapPin className="h-4 w-4" />
              <span>123 Finance St, Money City</span>
            </li>
          </ul>
        </div>
        <div>
          <h3 className="text-lg font-semibold text-foreground mb-4">Legal</h3>
          <ul className="space-y-2">
            <li><a href="#" className="hover:text-primary">Terms of Service</a></li>
            <li><a href="#" className="hover:text-primary">Privacy Policy</a></li>
            <li><a href="#" className="hover:text-primary">Cookie Policy</a></li>
          </ul>
        </div>
        <div className="md:text-right">
          <p className="text-sm">&copy; {new Date().getFullYear()} Cymbal Bank. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
