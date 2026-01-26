import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const PrivacyPolicy = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="pt-20">
        <div className="container mx-auto px-4 py-12 max-w-4xl">
          <h1 className="font-serif text-4xl font-bold text-forest-dark mb-8">
            Privacy Policy
          </h1>
          
          <div className="prose prose-lg max-w-none">
            <p className="text-muted-foreground mb-6">
              Last Updated: {new Date().toLocaleDateString()}
            </p>

            <div className="space-y-8">
              <section>
                <h2 className="text-2xl font-bold text-forest-dark mb-4">1. Introduction</h2>
                <p className="text-foreground">
                  Fortis ("we," "our," or "us") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website fortis.co.ke or use our services.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-forest-dark mb-4">2. Information We Collect</h2>
                <p className="text-foreground mb-3"><strong>For Farmers:</strong></p>
                <ul className="list-disc pl-6 space-y-2 mb-4">
                  <li>Name, contact details, and location</li>
                  <li>Farm size, type, and production capacity</li>
                  <li>Bank details for payments (securely processed)</li>
                  <li>Training and certification records</li>
                </ul>
                
                <p className="text-foreground mb-3"><strong>For Customers/Buyers:</strong></p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Purchase history and preferences</li>
                  <li>Delivery addresses</li>
                  <li>Payment information (handled by secure processors)</li>
                  <li>Communication preferences</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-forest-dark mb-4">3. How We Use Your Information</h2>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Process and manage farmer partnerships</li>
                  <li>Facilitate training and capacity building programs</li>
                  <li>Coordinate farm management services</li>
                  <li>Fulfill orders and deliveries</li>
                  <li>Provide customer support</li>
                  <li>Improve our services and website</li>
                  <li>Comply with legal obligations under Kenya's Data Protection Act, 2019</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-forest-dark mb-4">4. Data Sharing</h2>
                <p className="text-foreground mb-3">We only share your data with:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li><strong>Payment Processors:</strong> For secure transactions</li>
                  <li><strong>Delivery Partners:</strong> For order fulfillment</li>
                  <li><strong>Certification Bodies:</strong> For farmer certification (with consent)</li>
                  <li><strong>Government Authorities:</strong> When required by law</li>
                </ul>
                <p className="text-foreground mt-4">
                  We never sell your personal data to third parties.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-forest-dark mb-4">5. Your Rights (Kenya Data Protection Act)</h2>
                <p className="text-foreground">As per the Data Protection Act, 2019, you have the right to:</p>
                <ul className="list-disc pl-6 space-y-2 mt-3">
                  <li>Access your personal data</li>
                  <li>Correct inaccurate data</li>
                  <li>Delete your data (where applicable)</li>
                  <li>Object to processing</li>
                  <li>Data portability</li>
                  <li>Withdraw consent</li>
                </ul>
                <p className="text-foreground mt-4">
                  To exercise these rights, contact us at <strong>privacy@fortis.co.ke</strong>
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-forest-dark mb-4">6. Data Security</h2>
                <p className="text-foreground">
                  We implement appropriate technical and organizational measures to protect your personal data against unauthorized access, alteration, disclosure, or destruction.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-forest-dark mb-4">7. Contact Us</h2>
                <p className="text-foreground">
                  For any privacy-related questions, contact our Data Protection Officer:
                </p>
                <div className="mt-4 p-4 bg-gray-50 rounded-lg">
                  <p><strong>Email:</strong> privacy@fortis.co.ke</p>
                  <p><strong>Phone:</strong> +254 722 221 133</p>
                  <p><strong>Address:</strong>Fortis Business Park, Murang'a, Kenya</p>
                </div>
              </section>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default PrivacyPolicy;