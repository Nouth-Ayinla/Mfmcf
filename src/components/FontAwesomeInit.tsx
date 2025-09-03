// components/FontAwesomeInit.tsx
import { library } from '@fortawesome/fontawesome-svg-core';
import { 
  faPray, 
  faBible, 
  faHandsHelping, 
  faGraduationCap,
  faVideo,
  faFireAlt,
  faMusic,
  faMapMarkerAlt,
  faPhoneAlt,
  faEnvelope,
  faClock,
  faSearchPlus,
  faChevronLeft,
  faChevronRight,
  faExternalLinkAlt
} from '@fortawesome/free-solid-svg-icons';
import { 
  faFacebookF, 
  faTwitter, 
  faTelegram, 
  faInstagram, 
  faYoutube 
} from '@fortawesome/free-brands-svg-icons';

library.add(
  faPray, 
  faBible, 
  faHandsHelping, 
  faGraduationCap,
  faVideo,
  faFireAlt,
  faMusic,
  faMapMarkerAlt,
  faPhoneAlt,
  faEnvelope,
  faClock,
  faSearchPlus,
  faChevronLeft,
  faChevronRight,
  faExternalLinkAlt,
  faFacebookF,
  faTwitter,
  faTelegram,
  faInstagram,
  faYoutube
);

const FontAwesomeInit: React.FC = () => {
  return null; // This component doesn't render anything
};

export default FontAwesomeInit;