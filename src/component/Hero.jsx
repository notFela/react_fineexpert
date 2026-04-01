import { CircleSmall } from 'lucide-react'
import React from 'react'

const Hero = () => {
    return (
        <div>
            <section
                id="services"
                className="relative h-screen bg-cover bg-center flex items-center justify-center text-white"
                style={{
                    backgroundImage: "url('https://images.unsplash.com/photo-1486406146926-c627a92ad1ab')",
                }}
            >
                {/* Overlay */}
                <div className="absolute inset-0 bg-blue-900/80"></div>

                {/* Content */}
                <div className="relative z-10 max-w-7xl mx-auto px-6 flex flex-col items-center text-center md:items-start md:text-left">

                    {/* Badge */}
                    <span className="inline-flex items-center gap-2 border border-blue-400/50 bg-blue-800/40 text-white text-xs px-4 py-1.5 rounded-full mb-6 backdrop-blur-sm">
                        <CircleSmall className="text-blue-400 fill-blue-400" size={14} />
                        Trusted by 500+ Businesses
                    </span>

                    {/* Heading */}
                    <h1 className="text-4xl md:text-6xl font-bold leading-tight max-w-3xl">
                        Precision Accounting for{' '}
                        <span className="text-blue-300">Growing Businesses</span>
                    </h1>

                    {/* Subtext */}
                    <p className="mt-6 max-w-xl text-gray-200">
                        We handle the numbers so you can handle the business. Expert tax
                        strategy, bookkeeping, and CFO services tailored to your goals.
                    </p>

                    {/* Buttons */}
                    <div className="mt-8 flex flex-col md:flex-row gap-4 w-full md:w-auto">
                        <button className="w-full md:w-auto bg-blue-600 px-6 py-3 rounded-md font-medium hover:bg-blue-700">
                            Schedule Consultation
                        </button>
                        <button className="w-full md:w-auto border border-white px-6 py-3 rounded-md font-medium hover:bg-white hover:text-blue-900">
                            View Services
                        </button>
                    </div>
                </div>
            </section>
        </div>
    )
}

export default Hero