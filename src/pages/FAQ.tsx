import { useState, useEffect, type ReactNode } from 'react';
import { ChevronDown } from 'lucide-react';
import SEOHead from '../components/SEOHead';
import AISummaryBlock from '../components/AISummaryBlock';

const faqStructuredData = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Why is tire condition important before hauling my RV?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Proper tire condition is crucial for safe transit. Worn, cracked, or damaged tires increase the risk of blowouts and unsafe handling during transport. Our team carefully inspects your RV tires prior to loading to prevent any accidents on the road."
      }
    },
    {
      "@type": "Question",
      "name": "How should my RV tires be inflated for transport?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Tires should be inflated according to the manufacturer's recommended pressure. Underinflated or overinflated tires can compromise stability and increase wear during transport. Ensuring proper tire pressure helps maintain safe handling for both the RV and the hauling vehicle."
      }
    },
    {
      "@type": "Question",
      "name": "Why does my RV need a fully functional 12-volt battery?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "A fully charged, functional 12-volt battery is required to operate your RV's emergency trailer brakes if needed. This is a critical safety measure to prevent accidents in case of sudden stops during transport."
      }
    },
    {
      "@type": "Question",
      "name": "Why do you need a set of trailer keys during transport?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Our team requires trailer keys to access the RV if needed during loading, unloading, or in case of an emergency. Having the keys ensures smooth operation of all essential systems and prevents delays or complications during transit."
      }
    },
    {
      "@type": "Question",
      "name": "Do I need insurance for my RV during transport?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. It is essential that the RV owner carries full coverage RV insurance that protects against physical damage. While we take every precaution, insurance coverage ensures you are financially protected against unforeseen events during or after transport."
      }
    },
    {
      "@type": "Question",
      "name": "Does RV HAULING carry the necessary insurance to tow my RV?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "YES. We carry full liability insurance, which is required by law, to tow your RV."
      }
    },
    {
      "@type": "Question",
      "name": "Why is it important to be upfront about tight or challenging maneuvers?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Full disclosure about narrow driveways, low-clearance areas, or other tight spots allows our team to plan appropriately. Being upfront helps prevent damage to your RV or property and ensures a safer, more efficient transport process. Extra charges will be levied for unusually difficult or time-consuming pickups or deliveries."
      }
    },
    {
      "@type": "Question",
      "name": "Why does clear and unobstructed access matter?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Our team requires sufficient space to safely load and unload your RV. Obstacles such as parked vehicles, low-hanging branches, or uneven terrain can delay transport and may result in extra charges. Ensuring clear access at both pickup and delivery points keeps your RV safe and the transport on schedule."
      }
    },
    {
      "@type": "Question",
      "name": "What is considered a normal amount of time for the driver to do the pickup and the delivery of my RV?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Under normal circumstances, it should take no longer than 20-30 minutes to do a pickup and no longer than 30-40 minutes to deliver an RV onto a site."
      }
    },
    {
      "@type": "Question",
      "name": "What does the driver expect to find when he arrives to pick up my RV?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Our drivers expect to find your RV in 100% roadworthy condition and fully ready for immediate inspection and hookup. It is the customer's responsibility to have all items secured and the area around the RV cleared for easy access. Stabilizer jacks should already be fully retracted. The driver will manage the landing jacks during hookup."
      }
    },
    {
      "@type": "Question",
      "name": "Could there be any additional charges once I've received my quote?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "YES, additional charges are possible. Quotes cover basic pickup and delivery only, of completely roadworthy RVs. Examples of situations where extra charges may apply include: Dealing with RV tire blowouts, Inflating RV tires to proper specifications, Providing supplemental 12V battery power for the RV, Emergency roadside assistance due to an issue with the RV."
      }
    }
  ]
};

interface FAQItemProps {
  question: string;
  answer: ReactNode;
}

const FAQItem = ({ question, answer }: FAQItemProps) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="bg-white border border-gray-200 rounded-lg mb-3 overflow-hidden transition-all duration-300">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-5 py-4 text-left font-semibold text-gray-800 flex justify-between items-center hover:bg-gray-50 transition-colors"
      >
        <span>{question}</span>
        <ChevronDown
          className={`h-5 w-5 text-gray-600 transition-transform duration-300 ${
            isOpen ? 'rotate-180' : ''
          }`}
        />
      </button>
      <div
        className={`overflow-hidden transition-all duration-300 ${
          isOpen ? 'max-h-96' : 'max-h-0'
        }`}
      >
        <div className="px-5 py-4 border-t border-gray-200 bg-gray-50 text-gray-700">
          {answer}
        </div>
      </div>
    </div>
  );
};

const faqData: FAQItemProps[] = [
  {
    question: "Why is tire condition important before hauling my RV?",
    answer: "Proper tire condition is crucial for safe transit. Worn, cracked, or damaged tires increase the risk of blowouts and unsafe handling during transport. Our team carefully inspects your RV tires prior to loading to prevent any accidents on the road."
  },
  {
    question: "How should my RV tires be inflated for transport?",
    answer: "Tires should be inflated according to the manufacturer's recommended pressure. Underinflated or overinflated tires can compromise stability and increase wear during transport. Ensuring proper tire pressure helps maintain safe handling for both the RV and the hauling vehicle."
  },
  {
    question: "Why does my RV need a fully functional 12-volt battery?",
    answer: "A fully charged, functional 12-volt battery is required to operate your RV's emergency trailer brakes if needed. This is a critical safety measure to prevent accidents in case of sudden stops during transport."
  },
  {
    question: "Why do you need a set of trailer keys during transport?",
    answer: "Our team requires trailer keys to access the RV if needed during loading, unloading, or in case of an emergency. Having the keys ensures smooth operation of all essential systems and prevents delays or complications during transit."
  },
  {
    question: "Do I need insurance for my RV during transport?",
    answer: "Yes. It is essential that the RV owner carries full coverage RV insurance that protects against physical damage. While we take every precaution, insurance coverage ensures you are financially protected against unforeseen events during or after transport."
  },
  {
    question: "Does RV HAULING carry the necessary insurance to tow my RV?",
    answer: "YES. We carry full liability insurance, which is required by law, to tow your RV."
  },
  {
    question: "Why is it important to be upfront about tight or challenging maneuvers?",
    answer: "Full disclosure about narrow driveways, low-clearance areas, or other tight spots allows our team to plan appropriately. Being upfront helps prevent damage to your RV or property and ensures a safer, more efficient transport process. Extra charges will be levied for unusually difficult or time-consuming pickups or deliveries."
  },
  {
    question: "Why does clear and unobstructed access matter?",
    answer: "Our team requires sufficient space to safely load and unload your RV. Obstacles such as parked vehicles, low-hanging branches, or uneven terrain can delay transport and may result in extra charges. Ensuring clear access at both pickup and delivery points keeps your RV safe and the transport on schedule."
  },
  {
    question: "What is considered a normal amount of time for the driver to do the pickup and the delivery of my RV?",
    answer: "Under normal circumstances, it should take no longer than 20-30 minutes to do a pickup and no longer than 30-40 minutes to deliver an RV onto a site."
  },
  {
    question: "What does the driver expect to find when he arrives to pick up my RV?",
    answer: "Our drivers expect to find your RV in 100% roadworthy condition and fully ready for immediate inspection and hookup. It is the customer's responsibility to have all items secured and the area around the RV cleared for easy access. Stabilizer jacks should already be fully retracted. The driver will manage the landing jacks during hookup."
  },
  {
    question: "Could there be any additional charges once I've received my quote?",
    answer: (
      <>
        YES, additional charges are possible. Quotes cover basic pickup and delivery only, of completely roadworthy RVs. Examples of situations where extra charges may apply include:
        <ul className="list-disc list-inside mt-2 space-y-1">
          <li>Dealing with RV tire blowouts</li>
          <li>Inflating RV tires to proper specifications</li>
          <li>Providing supplemental 12V battery power for the RV</li>
          <li>Emergency roadside assistance due to an issue with the RV</li>
        </ul>
      </>
    )
  }
];

const FAQ = () => {
  useEffect(() => {
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.text = JSON.stringify(faqStructuredData);
    script.id = 'faq-structured-data';
    document.head.appendChild(script);

    return () => {
      const existingScript = document.getElementById('faq-structured-data');
      if (existingScript) {
        existingScript.remove();
      }
    };
  }, []);

  return (
    <>
      <SEOHead
        title="RV Hauling FAQ | Tire Safety, Insurance, Transport Requirements - RV HAULING Western Canada"
        description="Find answers to common RV hauling questions: tire condition and inflation requirements, 12-volt battery needs for emergency trailer brakes, RV insurance requirements, transport procedures, roadside assistance, and what to expect during pickup and delivery across Western Canada."
        keywords="RV hauling FAQ, RV transport questions, RV tire inspection, RV tire safety requirements, RV tire inflation, 12-volt battery RV, RV emergency brakes, RV trailer brakes, RV transport insurance, RV liability insurance, RV roadworthy requirements, RV pickup requirements, RV delivery procedures, RV transport Western Canada, RV roadside assistance, RV tire blowout, RV battery service, RV hauling insurance coverage, professional RV transport FAQ, RV hauling Alberta, RV transport BC"
      />
      <div className="bg-green-50 min-h-screen py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold text-center text-blue-800 mb-6">
            Frequently Asked Questions (FAQ)
          </h1>

          <section className="mb-10">
            <h2 className="text-2xl font-semibold text-blue-800 mb-4">
              About Our RV Hauling Services
            </h2>
            <p className="text-gray-700 mb-6">
              We provide reliable point-to-point RV hauling anywhere in Western Canada. Our experienced team ensures your RV is transported safely, efficiently, and in full compliance with industry best practices.
            </p>
          </section>

          <div className="space-y-2">
            {faqData.map((faq, index) => (
              <FAQItem key={index} question={faq.question} answer={faq.answer} />
            ))}
          </div>
        </div>
      </div>
      <AISummaryBlock />
    </>
  );
};

export default FAQ;
