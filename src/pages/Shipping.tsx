
export default function ShippingPage() {
  return (
    <div className="max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold mb-8">Shipping Policy</h1>
      
      <div className="prose prose-lg dark:prose-invert">
        <h2>Delivery Information</h2>
        <p>
          At IndiaSmart Shop, we strive to deliver your smartphones as quickly as possible. 
          We offer various shipping options to meet your needs throughout India.
        </p>
        
        <h3>Standard Delivery</h3>
        <ul>
          <li>Free for orders above ₹5,000</li>
          <li>₹99 for orders below ₹5,000</li>
          <li>Delivery within 3-5 business days</li>
          <li>Available across all major cities and towns in India</li>
        </ul>
        
        <h3>Express Delivery</h3>
        <ul>
          <li>₹199 flat fee</li>
          <li>Delivery within 24-48 hours</li>
          <li>Available in select metro cities: Delhi NCR, Mumbai, Bangalore, Chennai, Hyderabad, Kolkata</li>
        </ul>
        
        <h3>Same-Day Delivery</h3>
        <ul>
          <li>₹299 flat fee</li>
          <li>Order before 12 PM to get delivery on the same day</li>
          <li>Available only in select areas of Delhi NCR, Mumbai, and Bangalore</li>
        </ul>
        
        <h2>Order Tracking</h2>
        <p>
          Once your order is shipped, you will receive a tracking number via email and SMS. 
          You can track your order status on our website using this number or your order ID.
        </p>
        
        <h2>Delivery Areas</h2>
        <p>
          We currently deliver to most locations across India. However, certain remote areas
          might have extended delivery timeframes or additional shipping charges. You will be
          notified about any such charges during the checkout process.
        </p>
        
        <h2>International Shipping</h2>
        <p>
          At this time, we do not offer international shipping. Our services are limited to 
          addresses within India only.
        </p>
        
        <h2>Shipping Delays</h2>
        <p>
          While we strive to meet all delivery estimates, delays may occasionally occur due to
          unforeseen circumstances such as extreme weather conditions, natural disasters, or
          logistical challenges. We'll keep you informed about any potential delays affecting
          your order.
        </p>
      </div>
    </div>
  );
}
