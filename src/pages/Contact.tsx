
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "@/components/ui/sonner";

export default function ContactPage() {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Your message has been sent! We'll get back to you soon.");
  };
  
  return (
    <div className="max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Contact Us</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        <div>
          <p className="text-muted-foreground mb-8">
            Have questions about our products, deliveries, or need assistance with an order?
            Our customer service team is here to help!
          </p>
          
          <div className="space-y-6">
            <div>
              <h3 className="font-semibold text-lg mb-1">Customer Support</h3>
              <p className="text-muted-foreground">support@indiasmartshop.com</p>
              <p className="text-muted-foreground">+91 98765 43210</p>
            </div>
            
            <div>
              <h3 className="font-semibold text-lg mb-1">Business Inquiries</h3>
              <p className="text-muted-foreground">business@indiasmartshop.com</p>
            </div>
            
            <div>
              <h3 className="font-semibold text-lg mb-1">Office Address</h3>
              <address className="text-muted-foreground not-italic">
                IndiaSmart Shop<br />
                Tech Park, 4th Floor<br />
                Sector 62, Noida<br />
                Uttar Pradesh, India
              </address>
            </div>
            
            <div>
              <h3 className="font-semibold text-lg mb-1">Hours</h3>
              <p className="text-muted-foreground">
                Monday - Friday: 9:00 AM - 6:00 PM<br />
                Saturday: 10:00 AM - 4:00 PM<br />
                Sunday: Closed
              </p>
            </div>
          </div>
        </div>
        
        <div className="border rounded-xl p-6 bg-card">
          <h2 className="text-xl font-semibold mb-4">Send us a message</h2>
          
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name">Name</Label>
              <Input id="name" name="name" required />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" name="email" type="email" required />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="subject">Subject</Label>
              <Input id="subject" name="subject" required />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="message">Message</Label>
              <Textarea id="message" name="message" rows={5} required />
            </div>
            
            <Button type="submit" className="w-full">
              Send Message
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
}
