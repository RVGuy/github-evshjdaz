import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

interface SEOHeadProps {
  title?: string;
  description?: string;
  canonicalUrl?: string;
  keywords?: string;
}

const SEOHead = ({
  title = "RV HAULING - Professional RV Transport Services in Western Canada | AB, BC, SK, MB",
  description = "Professional RV transportation services across Western Canada. Safe and reliable RV hauling with experienced drivers and modern equipment. Serving Alberta, British Columbia, Saskatchewan, and Manitoba.",
  canonicalUrl,
  keywords = "RV hauling, RV transport, RV delivery, motorhome hauling, travel trailer transport, fifth wheel transport, Class A motorhome transport, camper trailer hauling, RV tire inspection, RV tire safety, RV 12-volt battery, RV emergency brakes, RV transport insurance, RV liability insurance, RV roadside assistance, campground delivery, seasonal site relocation, RV transportation Alberta, RV hauling BC, RV transport Saskatchewan, RV delivery Manitoba, professional RV transport Western Canada, safe RV delivery, luxury RV transport, recreational vehicle delivery"
}: SEOHeadProps) => {
  const location = useLocation();
  const baseUrl = "https://ihaulrvs.ca";
  const fullUrl = canonicalUrl || `${baseUrl}${location.pathname}`;

  useEffect(() => {
    document.title = title;
    
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', description);
    }

    const metaKeywords = document.querySelector('meta[name="keywords"]');
    if (metaKeywords) {
      metaKeywords.setAttribute('content', keywords);
    }

    let canonicalTag = document.querySelector('link[rel="canonical"]');
    if (!canonicalTag) {
      canonicalTag = document.createElement('link');
      canonicalTag.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalTag);
    }
    canonicalTag.setAttribute('href', fullUrl);

    const ogTitle = document.querySelector('meta[property="og:title"]');
    const ogDescription = document.querySelector('meta[property="og:description"]');
    const ogUrl = document.querySelector('meta[property="og:url"]');

    if (ogTitle) ogTitle.setAttribute('content', title);
    if (ogDescription) ogDescription.setAttribute('content', description);
    if (ogUrl) ogUrl.setAttribute('content', fullUrl);
  }, [title, description, fullUrl, keywords]);

  return null;
};

export default SEOHead;