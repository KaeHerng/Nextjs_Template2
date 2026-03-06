import MainLayout from "@/components/MainLayout";
import AnimatedContainer from "@/components/AnimatedContainer";
import ReviewCard from "./components/ReviewCard";
import Marquee from "@/components/Marquee";
import { TestimonialCarousel } from "@/components/testimonial";
import TypingText from "@/components/TypingText";
import ProductGrid from "./components/ProductGrid";
import { CreditCard } from "@/components/CreditCard";
import RealEstateCard from "./components/RealEstateCard";
import ProductCard from "./components/ProductsCards";
import SpotlightBox from "./components/SpotlightBox";
import { Dock, DockIcon, DockItem, DockLabel } from "@/components/ui/dock";
import {
  Activity,
  Component,
  HomeIcon,
  Mail,
  Package,
  ScrollText,
  SunMoon,
} from "lucide-react";

// Server component 可以安全 fetch 数据
async function getmarqueeData() {
  return [
    {
      id: 1,
      name: "Sarah Johnson",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=sarah",
      rating: 5,
      review:
        "This product exceeded my expectations! The quality is outstanding and the customer service was excellent.",
    },
    {
      id: 2,
      name: "Michael Chen",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=michael",
      rating: 4,
      review:
        "Great value for money. Would definitely recommend to others looking for a reliable solution.",
    },
    {
      id: 3,
      name: "Emma Davis",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=emma",
      rating: 5,
      review:
        "Absolutely love it! The features are exactly what I needed, and it's so easy to use.",
    },
    {
      id: 4,
      name: "James Wilson",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=james",
      rating: 4,
      review:
        "Very impressed with the quality and attention to detail. A fantastic product overall.",
    },
  ];
}

const TESTIMONIAL_DATA = [
  {
    id: 1,
    name: "John Doe",
    avatar: "https://randomuser.me/api/portraits/men/1.jpg",
    description:
      "Amazing experience working with this team! The results exceeded my expectations.",
  },
  {
    id: 2,
    name: "Jane Smith",
    avatar: "https://randomuser.me/api/portraits/women/1.jpg",
    description: "Highly recommended! Great service and professional approach.",
  },
  {
    id: 3,
    name: "Mike Johnson",
    avatar: "https://randomuser.me/api/portraits/men/2.jpg",
    description:
      "Exceptional quality and professionalism. Would definitely work with them again.",
  },
];

const PRODUCTS = [
  {
    name: "Nike Shoes",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff",
    price: "$199.99",
    description: "Premium comfort with innovative design. Perfect for both casual wear and sports activities.",
  },
  {
    name: "Adidas Sneakers",
    image: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f",
    price: "$149.99",
    description: "Stylish and durable sneakers for daily use and sports.",
  },
  {
    name: "Puma Sports Shoes",
    image: "https://images.unsplash.com/photo-1594633314854-4e5e3c33fc41",
    price: "$129.99",
    description: "Lightweight and comfortable for all sports activities.",
  },
  {
    name: "Reebok Trainers",
    image: "https://images.unsplash.com/photo-1600185367710-1bfc531f0e4c",
    price: "$139.99",
    description: "High-performance trainers with excellent support and cushioning.",
  },
];

const RealEstatelist = [
    {
      name: "Batumi, Georgia",
      images: [
        "https://ui.lukacho.com/_next/static/media/1.3a5bf91d.webp",
        "https://ui.lukacho.com/_next/static/media/2.6a8dd51d.webp",
        "https://ui.lukacho.com/_next/static/media/3.d95288b3.webp",
        "https://ui.lukacho.com/_next/static/media/4.0de1e023.webp",
      ],
      price: "RM 200",
      description: "5000 Kilometers away",
    },
    {
      name: "Batumi, Georgia",
      images: [
        "https://ui.lukacho.com/_next/static/media/1.3a5bf91d.webp",
        "https://ui.lukacho.com/_next/static/media/2.6a8dd51d.webp",
        "https://ui.lukacho.com/_next/static/media/3.d95288b3.webp",
        "https://ui.lukacho.com/_next/static/media/4.0de1e023.webp",
      ],
      price: "RM 200",
      description: "5000 Kilometers away",
    },
    {
      name: "Batumi, Georgia",
      images: [
        "https://ui.lukacho.com/_next/static/media/1.3a5bf91d.webp",
        "https://ui.lukacho.com/_next/static/media/2.6a8dd51d.webp",
        "https://ui.lukacho.com/_next/static/media/3.d95288b3.webp",
        "https://ui.lukacho.com/_next/static/media/4.0de1e023.webp",
      ],
      price: "RM 200",
      description: "5000 Kilometers away",
    },
    {
      name: "Batumi, Georgia",
      images: [
        "https://ui.lukacho.com/_next/static/media/1.3a5bf91d.webp",
        "https://ui.lukacho.com/_next/static/media/2.6a8dd51d.webp",
        "https://ui.lukacho.com/_next/static/media/3.d95288b3.webp",
        "https://ui.lukacho.com/_next/static/media/4.0de1e023.webp",
      ],
      price: "RM 200",
      description: "5000 Kilometers away",
    },
]

const PRODUCTS2 = [
    {
      category: "Indoor",
      title:"Peace Lily",
      price: "$36.00",
      image: "https://static.vecteezy.com/system/resources/thumbnails/043/974/453/small_2x/a-tall-green-plant-is-standing-in-a-blue-pot-png.png",
      bgColor: "bg-orange-500",
      priceColor: "text-orange-500",
    },
    {
      category: "Indoor",
      title:"Peace Lily",
      price: "$36.00",
      image: "https://static.vecteezy.com/system/resources/thumbnails/024/859/837/small/monstera-plant-in-ceramic-pot-illustration-ai-generative-png.png",
      bgColor: "bg-orange-500",
      priceColor: "text-orange-500",
    }
];

const dockdata = [
  { title: "Home", icon: <HomeIcon className="h-full w-full text-neutral-600 dark:text-neutral-300" /> },
  { title: "Products", icon: <Package className="h-full w-full text-neutral-600 dark:text-neutral-300" /> },
  { title: "Components", icon: <Component className="h-full w-full text-neutral-600 dark:text-neutral-300" /> },
  { title: "Activity", icon: <Activity className="h-full w-full text-neutral-600 dark:text-neutral-300" /> },
  { title: "Change Log", icon: <ScrollText className="h-full w-full text-neutral-600 dark:text-neutral-300" /> },
  { title: "Email", icon: <Mail className="h-full w-full text-neutral-600 dark:text-neutral-300" /> },
  { title: "Theme", icon: <SunMoon className="h-full w-full text-neutral-600 dark:text-neutral-300" /> },
];

export default async function DashboardPage() {
  const reviews = await getmarqueeData();

  return (
    <MainLayout>
      <AnimatedContainer>
        <h2 className="text-2xl md:text-3xl font-bold mb-6 text-gray-800">
          Components
        </h2>

         {/* Typing Text and Testimonial Carousel Section */}
        <div className="w-full flex flex-col md:flex-row justify-between items-center mt-10">
          <div className="flex justify-center w-full md:w-1/2">
             <div className="text-4xl font-mono text-black">
               <TypingText words={["Hello World", "This is Typing Effect"]} />
               <span className="animate-pulse">|</span>
             </div>
          </div>
          <TestimonialCarousel
            testimonials={TESTIMONIAL_DATA}
            className="flex justify-center w-full md:w-1/2"
          />
        </div>

        {/* Product Grid Section */}
        <div className="w-full max-w-screen-xl mx-auto mt-10">
          <ProductGrid products={PRODUCTS} />
        </div>

        {/* Marquee Section */}
        <div className="w-full max-w-screen-xl mx-auto mt-10">
          <Marquee direction="left" speed={10}>
            {reviews.map((review) => (
              <ReviewCard key={review.id} {...review} />
            ))}
          </Marquee>
        </div>

        <div className="w-full flex flex-col md:flex-row justify-between items-center mt-10 mb-10">
            <div className="flex justify-center w-full md:w-1/2">
                <CreditCard
                  cardNumber="4111 1111 1111 9743"
                  cardHolder="Ronaldo"
                  expiryDate="12/24"
                />
            </div>
            <div className="flex justify-center w-full md:w-1/2">
                <SpotlightBox />
            </div>
        </div>

        {/* RealEstateCard Section */}
        <div className="p-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {RealEstatelist.map((item, index) => (
            <RealEstateCard key={index} items={item} />
          ))}
        </div>

        {/* ProductsCards Section */}
        <div className="p-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {PRODUCTS2.map((products, index) => (
              <ProductCard key={index} products={products} />
            ))}
        </div>

        <div className="w-full flex flex-col md:flex-row justify-between items-center mt-10 mb-10">
            <div className="flex justify-center w-full md:w-1/2">
                <Dock className="items-end pb-3">
                  {dockdata.map((item, idx) => (
                    <DockItem
                      key={idx}
                      className="aspect-square rounded-full bg-gray-200 dark:bg-neutral-800"
                    >
                      <DockLabel>{item.title}</DockLabel>
                      <DockIcon>{item.icon}</DockIcon>
                    </DockItem>
                  ))}
                </Dock>
            </div>
            <div className="flex justify-center w-full md:w-1/2">
                <SpotlightBox />
            </div>
        </div>
      </AnimatedContainer>
    </MainLayout>
  );
}
