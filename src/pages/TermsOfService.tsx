import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const TermsOfService = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="pt-20">
        <div className="container mx-auto px-4 py-12 max-w-4xl">
          <h1 className="font-serif text-4xl font-bold text-forest-dark mb-8">
            Terms of Service
          </h1>
          
          <div className="prose prose-lg max-w-none">
            <p className="text-muted-foreground mb-6">
              Effective Date: {new Date().toLocaleDateString()}
            </p>

            <div className="space-y-8">
              <section>
                <h2 className="text-2xl font-bold text-forest-dark mb-4">1. Acceptance of Terms</h2>
                <p className="text-foreground">
                  By accessing and using fortis.co.ke (the "Website") and Fortis services, you agree to be bound by these Terms of Service and all applicable laws and regulations in Kenya.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-forest-dark mb-4">2. Services Description</h2>
                <p className="text-foreground">Fortis provides:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li><strong>Farm Management Services:</strong> Structured 36-month farm partnership programs</li>
                  <li><strong>Training & Capacity Building:</strong> Agricultural training for farm personnel</li>
                  <li><strong>Agricultural Products:</strong> Sale and distribution of crops, fruits, herbs, livestock</li>
                  <li><strong>Supply Chain Management:</strong> Farm-to-table traceability systems</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-forest-dark mb-4">3. Farmer Partnerships</h2>
                <p className="text-foreground mb-3"><strong>3.1 36-Month Contracts</strong></p>
                <p className="text-foreground">
                  Farmer partnerships require signing a 36-month agreement detailing production targets, pricing, and quality standards.
                </p>
                
                <p className="text-foreground mb-3 mt-4"><strong>3.2 Fair Trade Pricing</strong></p>
                <p className="text-foreground">
                  Prices are determined based on quality grading, market rates, and agreed-upon terms in the partnership contract.
                </p>
                
                <p className="text-foreground mb-3 mt-4"><strong>3.3 Quality Standards</strong></p>
                <p className="text-foreground">
                  All produce must meet Fortis quality specifications. Rejected produce may result in adjusted payments as per contract terms.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-forest-dark mb-4">4. Training Services</h2>
                <p className="text-foreground">
                  Training programs are provided on-site or at designated facilities. Attendance and certification requirements vary by program.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-forest-dark mb-4">5. Payments & Billing</h2>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Farmers are paid according to contract schedules upon delivery and quality verification</li>
                  <li>Customers must pay for orders as per agreed payment terms</li>
                  <li>Late payments may incur penalties as specified in individual contracts</li>
                  <li>All prices are in Kenyan Shillings unless otherwise stated</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-forest-dark mb-4">6. Intellectual Property</h2>
                <p className="text-foreground">
                  All training materials, farm management systems, software, and proprietary methodologies remain the intellectual property of Fortis Ltd.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-forest-dark mb-4">7. Limitation of Liability</h2>
                <p className="text-foreground">
                  Fortis shall not be liable for losses due to:
                </p>
                <ul className="list-disc pl-6 space-y-2 mt-3">
                  <li>Acts of God (drought, floods, etc.)</li>
                  <li>Market fluctuations</li>
                  <li>Third-party service failures</li>
                  <li>Farmer non-compliance with training protocols</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-forest-dark mb-4">8. Dispute Resolution</h2>
                <p className="text-foreground">
                  Any disputes arising from these terms shall first attempt resolution through mediation in Nairobi, Kenya. Unresolved disputes will be settled in accordance with Kenyan law in Nairobi courts.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-forest-dark mb-4">9. Amendments</h2>
                <p className="text-foreground">
                  Fortis reserves the right to modify these terms at any time. Continued use of services after changes constitutes acceptance of new terms.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-forest-dark mb-4">10. Contact Information</h2>
                <div className="mt-4 p-4 bg-gray-50 rounded-lg">
                  <p><strong>Fortis Farmers Centre</strong></p>
                  <p>Fortis Business Park, Murang'a, Kenya</p>
                  <p><strong>Email:</strong> connect@fortisfarmers.co.ke</p>
                  <p><strong>Phone:</strong> +254 722 221 133</p>
                  <p><strong>Business Hours:</strong> Mon-Fri, 8:00 AM - 5:00 PM EAT</p>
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

export default TermsOfService;