import { 
  FaGlobe, 
  FaInstagram, 
  FaMapMarkerAlt,
  FaWhatsapp,
  FaShoppingBag,
  FaTiktok
} from 'react-icons/fa';
import logo from './assets/jatirasa.png';


export const profile = {
  name: "Jati Rasa Gula Aren",
  bio: "🟤 Natural • 🍯 Sweet • 🌿 Healthy",
  avatar: logo,
};

export const links = [
  {
    title: "Personal Website",
    url: "https://fqhhh.github.io/jatirasa/",
    icon: <FaGlobe className="text-xl" />,
    color: "bg-amber-600 hover:bg-amber-700"
  },
  {
    title: "Online Store",
    url: "https://s.shopee.co.id/7KnpTJCZja",
    icon: <FaShoppingBag className="text-xl" />,
    color: "bg-emerald-600 hover:bg-emerald-700" 
  },
  {
    title: "Instagram",
    url: "https://www.instagram.com/gulaarenbulinda?igsh=cms1cm90bjU5bXd3",
    icon: <FaInstagram className="text-xl" />,
    color: "bg-rose-600 hover:bg-rose-700"
  },
  {
    title: "Whatsapp",
    url: "https://wa.me/6281219689674", 
    icon: <FaWhatsapp className="text-xl" />,
    color: "bg-green-600 hover:bg-green-700" 
  },
];

export const socialLinks = [
  
  {
    name: "tiktok",
    url: "https://tiktok.com/@yourprofile",
    icon: <FaTiktok className="w-5 h-5" />
  },
    {
    name: "Location",
    url: "https://www.google.com/maps/search/?api=1&query=-6.123637,106.1262548",              

    icon: <FaMapMarkerAlt className="w-5 h-5" />
  }
];

