import { Shield, MapPin, Award, Clock, Truck, Users } from "lucide-react";

const valueProps = [
  {
    icon: Shield,
    title: "36-Month Guarantee",
    description: "Lock in your supply with our industry-leading long-term commitment. Price stability and guaranteed volumes.",
  },
  {
    icon: MapPin,
    title: "Full Traceability",
    description: "Track every shipment back to the exact farm and harvest date. Complete transparency from field to facility.",
  },
  {
    icon: Award,
    title: "Certified Quality",
    description: "GlobalG.A.P and KEPHIS certified operations. International standards, Kenyan excellence.",
  },
  {
    icon: Clock,
    title: "Reliable Delivery",
    description: "Consistent supply schedules tailored to your operations. Never miss a production deadline.",
  },
  {
    icon: Truck,
    title: "Bulk Specialists",
    description: "Optimized for large-volume orders. Competitive pricing that scales with your business.",
  },
  {
    icon: Users,
    title: "Dedicated Support",
    description: "Your personal account manager ensures seamless communication and issue resolution.",
  },
];

export default function ValueProps() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        {/* Section Header - Match image exactly */}
        <div className="text-center mb-16">
          <h3 className="text-gray-500 text-sm uppercase tracking-wider font-medium mb-4">
            WHY PARTNER WITH US
          </h3>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8">
            Built for B2B Excellence
          </h2>
          <p className="text-gray-600 text-lg max-w-3xl mx-auto">
            We understand the unique challenges of bulk procurement. Our systems are designed to give you confidence, consistency, and control.
          </p>
        </div>

        {/* First 3 Value Props - Match the 3-column layout in image */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {valueProps.slice(0, 3).map((prop, index) => (
            <div
              key={index}
              className="text-center px-6 py-8 border border-gray-200 rounded-xl hover:border-emerald-500 transition-colors"
            >
              <div className="w-16 h-16 rounded-full bg-emerald-50 flex items-center justify-center mx-auto mb-6">
                <prop.icon className="w-8 h-8 text-emerald-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                {prop.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {prop.description}
              </p>
            </div>
          ))}
        </div>

        {/* Optional: Add the next 3 as a second row if needed */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {valueProps.slice(3).map((prop, index) => (
            <div
              key={index + 3}
              className="text-center px-6 py-8 border border-gray-200 rounded-xl hover:border-emerald-500 transition-colors"
            >
              <div className="w-16 h-16 rounded-full bg-emerald-50 flex items-center justify-center mx-auto mb-6">
                <prop.icon className="w-8 h-8 text-emerald-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                {prop.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {prop.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}