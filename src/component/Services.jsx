import { FileText, TrendingUp, ShieldCheck } from 'lucide-react'
import React from 'react'
import service from '../data/servicesData.json'

const iconMap = {
    FileText,
    TrendingUp,
    ShieldCheck,
}

const Services = () => {
    return (
        <div>
            <section id="services" className="py-20 px-6 bg-white">
                <div className="max-w-7xl mx-auto">

                    {/* Header */}
                    <div className="text-center mb-12">
                        <p className="text-blue-600 text-sm font-semibold uppercase tracking-widest mb-2">
                            Our Expertise
                        </p>
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                            Comprehensive Financial Solutions
                        </h2>
                        <p className="mt-4 text-gray-500 max-w-xl mx-auto text-sm">
                            From daily bookkeeping to complex tax litigation, we provide a full spectrum of accounting services.
                        </p>
                    </div>

                    {/* Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {service.map((svc) => {
                            const Icon = iconMap[svc.icon]
                            return (
                                <div key={svc.id} className="service-card">
                                    {/* Icon */}
                                    <div className="icon-wrapper">
                                        <Icon className="text-blue-600" size={22} />
                                    </div>

                                    {/* Text */}
                                    <div className="flex flex-col gap-2">
                                        <h3 className="text-lg font-bold text-gray-900">{svc.title}</h3>
                                        <p className="text-gray-500 text-sm leading-relaxed">{svc.description}</p>
                                    </div>

                                    {/* Link */}
                                    <a href="#" className="service-link">
                                        Learn more <span className="arrow-icon">→</span>
                                    </a>
                                </div>
                            )
                        })}
                    </div>
                </div>
            </section>
        </div>
    )
}

export default Services