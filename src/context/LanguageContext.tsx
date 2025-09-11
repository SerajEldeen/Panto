"use client";
import {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";
import en from "@/lang/en.json";
import ar from "@/lang/ar.json";

// Define the translation interface based on your JSON structure
interface NavbarTranslations {
  title: string;
  home: string;
  about: string;
  shop: string;
  testimonials: string;
  getStarted: string;
}

interface HeroTranslations {
  title: string;
  description: string;
  getStarted: string;
}

interface AboutTranslations {
  title: string;
  infos: {
    info1: string;
    info2: string;
    info3: string;
  };
  labels: {
    label1: string;
    label2: string;
    label3: string;
  };
}

interface ShopCategoryExample {
  image: string;
  price: string;
  description: string;
}

interface ShopCategory {
  label: string;
  value: string;
  examples: ShopCategoryExample[];
}

interface ShopTranslations {
  title: string;
  categories: ShopCategory[];
  price: string;
}

interface PreviewTranslations {
  heading1A: string;
  heading2A: string;
  paragraphA: string;
  heading1B: string;
  heading2B: string;
  paragraphB: string;
}

interface Testimonial {
  id: number;
  name: string;
  role: string;
  image: string;
  review: string;
  bg: string;
}

interface TestimonialsTranslations {
  title: string;
  paragraph: string;
  list: Testimonial[];
}

interface ContactTranslations {
  title: string;
  name: string;
  email: string;
  message: string;
  sendMessage: string;
}

interface FooterSection {
  title: string;
  li1: string;
  li2: string;
  li3: string;
}

interface FooterTranslations {
  title: string;
  paragraph: string;
  service: FooterSection;
  furniture: FooterSection;
  socials: FooterSection;
  copyright: string;
  termsAndConditions: string;
  privacyPolicy: string;
}

export interface Translations {
  navbar: NavbarTranslations;
  hero: HeroTranslations;
  about: AboutTranslations;
  shop: ShopTranslations;
  preview: PreviewTranslations;
  testimonials: TestimonialsTranslations;
  contact: ContactTranslations;
  footer: FooterTranslations;
}

// Define the context type
interface LangContextType {
  lang: string;
  toggleLang: () => void;
  t: Translations;
}

// Create context with proper typing
const LangContext = createContext<LangContextType | null>(null);

// Define props interface for LangProvider
interface LangProviderProps {
  children: ReactNode;
}

export const LangProvider = ({ children }: LangProviderProps) => {
  const [lang, setLang] = useState<string>("en");
  const [translations, setTranslations] = useState<Translations>(en);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    setTranslations(lang === "en" ? en : ar);
  }, [lang]);

  const toggleLang = () => {
    setLang((prev) => (prev === "en" ? "ar" : "en"));
  };

  return (
    <LangContext.Provider value={{ lang, toggleLang, t: translations }}>
      {children}
    </LangContext.Provider>
  );
};

export const useLang = (): LangContextType => {
  const context = useContext(LangContext);
  if (!context) {
    throw new Error("useLang must be used within a LangProvider");
  }
  return context;
};
