import { GiWhistle, GiWeight } from "react-icons/gi";
import { 
  FaFacebookF, 
  FaTwitter, 
  FaInstagram, 
  FaLinkedinIn, 
  FaDumbbell, 
  FaFire, 
  FaHeartPulse, 
  FaBullseye 
} from "react-icons/fa6";

export const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Programs", href: "#programs" },
  { name: "Trainers", href: "#trainers" },
  { name: "Membership", href: "#membership" },
  { name: "Gallery", href: "#gallery" },
  { name: "Contact", href: "#contact" },
];

export const programsData = [
  {
    title: "Strength Training",
    description: "Build raw power, increase bone density, and sculpt your physique with expert-led barbell and free weight training.",
    icon: FaDumbbell,
  },
  {
    title: "Functional Fitness",
    description: "Improve daily movement quality, core stability, and agility using athletic movements and kettlebell techniques.",
    icon: GiWeight,
  },
  {
    title: "Weight Loss",
    description: "Ignite your metabolism, burn fat, and sustain high energy with targeted high-intensity coaching.",
    icon: FaFire,
  },
  {
    title: "Cardio Conditioning",
    description: "Enhance cardiovascular endurance and stamina with modern metabolic conditioning methods.",
    icon: FaHeartPulse,
  },
  {
    title: "Cross Training",
    description: "A hybrid combination of gymnastics, weightlifting, and aerobic training built to test your mental and physical limits.",
    icon: FaBullseye,
  },
  {
    title: "Personal Coaching",
    description: "Get customized workout programming, tailored nutritional advice, and 1-on-1 support from certified professionals.",
    icon: GiWhistle,
  },
];

export const statsData = [
  { value: "5000", suffix: "+", label: "Active Members" },
  { value: "50", suffix: "+", label: "Expert Trainers" },
  { value: "15", suffix: "+", label: "Years Experience" },
  { value: "24", suffix: "/7", label: "Facility Access" },
];

export const trainersData = [
  {
    name: "Marcus Steele",
    specialty: "Head Coach & Strength Training",
    image: "https://images.unsplash.com/photo-1567013127542-490d757e51fc?auto=format&fit=crop&w=600&h=600&q=80",
    socials: [
      { icon: FaFacebookF, link: "#" },
      { icon: FaTwitter, link: "#" },
      { icon: FaInstagram, link: "#" },
      { icon: FaLinkedinIn, link: "#" },
    ],
  },
  {
    name: "Elena Rostova",
    specialty: "Functional Training & Crossfit",
    image: "https://images.unsplash.com/photo-1548690312-e3b507d8c110?auto=format&fit=crop&w=600&h=600&q=80",
    socials: [
      { icon: FaFacebookF, link: "#" },
      { icon: FaTwitter, link: "#" },
      { icon: FaInstagram, link: "#" },
      { icon: FaLinkedinIn, link: "#" },
    ],
  },
  {
    name: "Jordan Carter",
    specialty: "Cardio & Weight Loss Specialist",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&h=600&q=80",
    socials: [
      { icon: FaFacebookF, link: "#" },
      { icon: FaTwitter, link: "#" },
      { icon: FaInstagram, link: "#" },
      { icon: FaLinkedinIn, link: "#" },
    ],
  },
  {
    name: "Sarah Jenkins",
    specialty: "Nutrition & Lifestyle Coach",
    image: "https://images.unsplash.com/photo-1594381898411-846e7d193883?auto=format&fit=crop&w=600&h=600&q=80",
    socials: [
      { icon: FaFacebookF, link: "#" },
      { icon: FaTwitter, link: "#" },
      { icon: FaInstagram, link: "#" },
      { icon: FaLinkedinIn, link: "#" },
    ],
  },
];

export const galleryData = [
  {
    src: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=600&h=800&q=80",
    alt: "Athlete lifting heavy barbell",
    title: "Heavy Deadlifts",
    category: "Strength",
    gridClass: "col-span-1 row-span-2",
  },
  {
    src: "https://images.unsplash.com/photo-1518310383802-640c2de311b2?auto=format&fit=crop&w=600&h=400&q=80",
    alt: "Kettlebell swing exercise",
    title: "Functional Strength",
    category: "Functional",
    gridClass: "col-span-1 row-span-1",
  },
  {
    src: "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=600&h=400&q=80",
    alt: "Stretching and flexibility training",
    title: "Mobility & Flow",
    category: "Recovery",
    gridClass: "col-span-1 row-span-1",
  },
  {
    src: "https://images.unsplash.com/photo-1574680096145-d05b474e2155?auto=format&fit=crop&w=600&h=800&q=80",
    alt: "Row of treadmills in a gym",
    title: "Cardio Conditioning",
    category: "Cardio",
    gridClass: "col-span-1 row-span-2",
  },
  {
    src: "https://images.unsplash.com/photo-1599058917212-d750089bc07e?auto=format&fit=crop&w=800&h=500&q=80",
    alt: "Cross training workout",
    title: "Elite CrossFit",
    category: "Cross Training",
    gridClass: "col-span-1 md:col-span-2 row-span-1",
  },
];

export const membershipPlans = [
  {
    name: "Basic",
    price: "$29",
    billing: "month",
    features: [
      "Access to gym floor & equipment",
      "Standard opening hours access",
      "Locker room & shower access",
      "1 Complimentary fitness assessment",
      "Free Wi-Fi in lounge area",
    ],
    cta: "Join Basic",
    featured: false,
  },
  {
    name: "Premium",
    price: "$59",
    billing: "month",
    features: [
      "Full 24/7 gym access",
      "Access to all group fitness classes",
      "1 Personal training session / month",
      "Sauna & steam room access",
      "10% discount on supplements & apparel",
      "Free guest pass per month",
    ],
    cta: "Join Premium",
    featured: true,
  },
  {
    name: "Elite",
    price: "$99",
    billing: "month",
    features: [
      "Unlimited 24/7 VIP access",
      "All Premium features included",
      "4 Personal training sessions / month",
      "Custom nutrition & macro planning",
      "Complimentary beverage bar (1/day)",
      "Dedicated luxury locker & towel service",
      "Free body scans & biometric tracking",
    ],
    cta: "Join Elite",
    featured: false,
  },
];

export const testimonialsData = [
  {
    name: "Julian Reynolds",
    role: "Powerlifter & Member",
    quote: "Apex Fitness is an absolute game-changer. The equipment is state-of-the-art and always clean, the trainers are highly knowledgeable, and the community drives you to lift heavier every day.",
    rating: 5,
  },
  {
    name: "Arthur Miller",
    role: "Corporate Professional",
    quote: "The 24/7 access is perfect for my busy executive schedule. Step in at 5 AM or 11 PM, and the energy is still premium. The facilities feel like a luxury spa and elite training center combined.",
    rating: 5,
  },
  {
    name: "Elena Rostova",
    role: "Functional Athlete",
    quote: "Apex is the only gym in the city that has the exact rig layout and quality bumper plates I need for Olympic lifting. Marcus and the team have built a world-class training ground.",
    rating: 5,
  },
];
