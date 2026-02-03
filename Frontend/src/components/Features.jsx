// import React from "react";
// import { Headphones, Shield, Truck } from "lucide-react";

// const Features = () => {
//   return (
//     <section className="py-12 bg-muted/50">
//       <div className="max-w-7xl mx-auto px-4">

//         <div className="grid gap-8 md:grid-cols-3">

//           {/* FEATURE 1 */}
//           <div className="flex items-center space-x-4">
//             <div className="h-12 w-12 bg-blue-100 rounded-full flex items-center justify-center">
//               <Truck className="h-6 w-6 text-blue-600" />
//             </div>
//             <div>
//               <h3 className="font-semibold">Free Shipping</h3>
//               <p className="text-muted-foreground">
//                 On orders over $50
//               </p>
//             </div>
//           </div>

//           {/* FEATURE 2 */}
//           <div className="flex items-center space-x-4">
//             <div className="h-12 w-12 bg-green-100 rounded-full flex items-center justify-center">
//               <Shield className="h-6 w-6 text-green-600" />
//             </div>
//             <div>
//               <h3 className="font-semibold">Secure Payment</h3>
//               <p className="text-muted-foreground">
//                 100% secure transactions
//               </p>
//             </div>
//           </div>

//           {/* FEATURE 3 */}
//           <div className="flex items-center space-x-4">
//             <div className="h-12 w-12 bg-purple-100 rounded-full flex items-center justify-center">
//               <Headphones className="h-6 w-6 text-purple-600" />
//             </div>
//             <div>
//               <h3 className="font-semibold">24/7 Support</h3>
//               <p className="text-muted-foreground">
//                 Dedicated support team
//               </p>
//             </div>
//           </div>

//         </div>
//       </div>
//     </section>
//   );
// };

// export default Features;

import React from "react";
import {
  Truck,
  ShieldCheck,
  Headphones,
  RefreshCcw,
  CreditCard,
  BadgeCheck,
} from "lucide-react";

const Features = () => {
  const items = [
    {
      icon: <Truck className="h-6 w-6 text-blue-600" />,
      title: "Free Shipping",
      desc: "On orders above $50",
      bg: "bg-blue-100",
    },
    {
      icon: <ShieldCheck className="h-6 w-6 text-green-600" />,
      title: "Secure Payments",
      desc: "100% protected checkout",
      bg: "bg-green-100",
    },
    {
      icon: <Headphones className="h-6 w-6 text-purple-600" />,
      title: "24/7 Support",
      desc: "Dedicated support team",
      phone: "1800-123-456",
      bg: "bg-purple-100",
    },
    {
      icon: <RefreshCcw className="h-6 w-6 text-orange-600" />,
      title: "Easy Returns",
      desc: "7-day return policy",
      bg: "bg-orange-100",
    },
    {
      icon: <CreditCard className="h-6 w-6 text-pink-600" />,
      title: "Multiple Payments",
      desc: "Cards, UPI & COD",
      bg: "bg-pink-100",
    },
    {
      icon: <BadgeCheck className="h-6 w-6 text-indigo-600" />,
      title: "Quality Assured",
      desc: "Certified products",
      bg: "bg-indigo-100",
    },
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item, index) => (
            <div
              key={index}
              className="flex items-start gap-4 bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition"
            >
              <div
                className={`h-12 w-12 ${item.bg} rounded-full flex items-center justify-center`}
              >
                {item.icon}
              </div>
              <div>
                <h4 className="font-semibold text-lg">
                  {item.title}
                </h4>
                <p className="text-sm text-gray-500">
                  {item.desc}
                </p>
                {item.phone && (
                  <a
                    href={`tel:${item.phone.replace(/\D/g, "")}`}
                    className="mt-2 inline-block text-sm font-semibold text-purple-600 hover:text-purple-700"
                  >
                    Call: {item.phone}
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Features;
