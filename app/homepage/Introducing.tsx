'use client'

import { ArrowRight } from 'lucide-react'

export default function Introducing() {
  const banners = [
    {
      id: 1,
      title: "New Apple Homepod Mini",
      description: "Jam-packed with innovation, HomePod mini delivers unexpectedly.",
      buttonText: "SHOP NOW",
      badge: "INTRODUCING",
      badgeColor: "blue",
      image: "",
      bgColor: "bg-gray-100",
      textColor: "text-black",
      buttonColor: "bg-primary-600 text-white",
      arrowColor: "text-white"
    },
    {
      id: 2,
      title: "Xiaomi Mi 11 Ultra",
      specs: "12GB+256GB",
      disclaimer: "*Data provided by internal laboratories. Industry measurment.",
      buttonText: "SHOP NOW",
      badge: "INTRODUCING NEW",
      badgeColor: "yellow",
      image: "📱",
      price: "$590",
      bgColor: "bg-green-800",
      textColor: "text-white",
      buttonColor: "bg-white text-black",
      arrowColor: "text-black"
    }
  ]

  const getBadgeColor = (color: string) => {
    switch (color) {
      case 'blue':
        return 'bg-blue-600 text-white'
      case 'yellow':
        return 'bg-yellow-400 text-black'
      default:
        return 'bg-gray-500 text-white'
    }
  }

  return (
    <section className="py-8 md:py-16 bg-white">
      <div className="max-w-[1440px] mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-8">
          {/* Left Banner - Apple HomePod Mini */}
          <div className="relative overflow-hidden flex items-center bg-[#F2F4F5] gap-3 md:gap-[40px] rounded-[4px] p-4 md:p-[44px] w-full h-auto md:h-[368px]">
            <div className="flex-1 max-w-md">
              {/* Badge */}
              <div className="mb-2 md:mb-4">
                <span className="text-xs font-bold px-2 md:px-3 py-1 rounded bg-[#2DA5F3] text-white font-semibold text-[12px] md:text-[14px] py-[4px] md:py-[6px] px-[8px] md:px-[12px]">
                  INTRODUCING
                </span>
              </div>
              
              {/* Title */}
              <h2 className="mb-2 md:mb-4 leading-tight text-[18px] md:text-[32px] text-[#191C1F]" style={{ 
                fontWeight: 600,
                lineHeight: '1.2',
              }}>
                New Apple<br />Homepod Mini
              </h2>
              
              {/* Description */}
              <p className="mb-4 md:mb-6 text-[#475156] text-[13px] md:text-[16px]" style={{ 
                lineHeight: '1.4',
                fontWeight: 400
              }}>
                Jam-packed with innovation, HomePod mini delivers unexpectedly.
              </p>
              
              {/* Call to Action Button */}
              <button className="hover:opacity-90 transition-opacity flex items-center justify-center bg-[#08B564] py-2 md:py-[20px] gap-2 md:gap-[8px] text-white w-full md:w-[191px] h-[40px] md:h-[56px] rounded-[6px] text-[13px] md:text-[16px]" style={{
                fontWeight: 600,
                letterSpacing: '0.5px'
              }}>
                <span>SHOP NOW</span>
                <ArrowRight size={14} className="text-white md:w-5 md:h-5" />
              </button>
            </div>
            
            {/* Product Image - Right side */}
            <div className="flex-shrink-0 relative w-[100px] md:w-[240px] h-[100px] md:h-[240px]">
              <img 
                src="/images/apple_homepod.png" 
                alt="Apple HomePod Mini" 
                className="w-full h-full object-contain"
              />
            </div>
          </div>

          {/* Right Banner - Xiaomi Mi 11 Ultra */}
          <div className="rounded-[4px] flex items-end gap-2 md:gap-[12px] w-full h-auto md:h-[368px]" style={{ 
            background: 'linear-gradient(to bottom, #0F8F46, #04411E)',
          }}>
            {/* Left Div - Content */}
            <div className="h-full py-4 md:py-[44px] pl-4 md:pl-[44px] w-full md:w-[324px]">
              {/* Badge */}
              <div className="mb-2 md:mb-4">
                <span className="font-semibold rounded-[2px] bg-[#EFD33D] py-[4px] md:py-[6px] px-[8px] md:px-[12px] w-auto md:w-[158px] h-[28px] md:h-[32px] text-[12px] md:text-[14px] text-[#191C1F]" style={{
                  fontWeight: 600,
                  lineHeight: '1.2',
                }}>
                  INTRODUCING NEW
                </span>
              </div>
              
              {/* Title */}
              <h2 className="text-white mb-2 leading-tight font-semibold text-[18px] md:text-[32px]" style={{ 
                fontWeight: 600,
                lineHeight: '1.2'
              }}>
                Xiaomi Mi 11 Ultra <br/>12GB+256GB
              </h2>
              
              {/* Disclaimer */}
              <p className="mb-4 md:mb-6 text-[#ADB7BC] text-[12px] md:text-[14px]" style={{ 
                lineHeight: '1.4',
              }}>
                *Data provided by internal laboratories. Industry measurment.
              </p>
              
              {/* Call to Action Button */}
              <button className="hover:opacity-90 w-full md:w-[191px] h-[40px] md:h-[56px] transition-opacity flex items-center justify-center bg-white rounded-[3px] text-[#08B564] gap-2 md:gap-[12px] font-bold text-[13px] md:text-[16px]" style={{
                letterSpacing: '0.5px'
              }}>
                <span>SHOP NOW</span>
                <ArrowRight size={14} className="md:w-5 md:h-5" />
              </button>
            </div>
            
            {/* Right Div - Image and Price Badge */}
            <div className="relative w-[160px] h-[160px] md:w-[312px] h-[120px] md:h-full flex-shrink-0">
              <img 
                src="/images/xiaomi_ultra.png" 
                alt="Xiaomi Mi 11 Ultra" 
                className="absolute bottom-0 md:bottom-[-15px] right-0 object-contain w-full h-full"
              />
              {/* Price Badge */}
              <div className="absolute top-1 md:top-4 right-1 md:right-4 text-white font-bold rounded-full flex items-center justify-center bg-[#2DA5F3] w-[36px] h-[36px] md:w-[88px] md:h-[88px] text-[12px] md:text-[20px] font-semibold" style={{
                lineHeight: '1.2',
              }}>
                $590
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
} 