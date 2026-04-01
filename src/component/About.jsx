import { CheckCircle } from 'lucide-react'
import React from 'react'
import data from '../data/whyData.json'

const About = () => {
    return (
        <div>

            <section id="about" className="about-section py-20 px-6 text-white">
                <div className="about-content max-w-7xl mx-auto flex flex-col md:flex-row gap-12">

                    {/* Left */}
                    <div className="flex-1">
                        <h2 className="text-3xl md:text-4xl font-bold mb-4">
                            Why Partner With FinExpert?
                        </h2>
                        <p className="text-gray-400 text-sm leading-relaxed mb-8 max-w-md">
                            We believe in proactive accounting. Instead of just reporting what happened,
                            we help you plan for what's next. Our team of CPAs and financial advisors are
                            dedicated to your success.
                        </p>

                        {/* Features */}
                        <ul className="flex flex-col gap-1">
                            {data.features.map((feature) => (
                                <li key={feature.id} className="feature-item">
                                    <CheckCircle className="check-icon text-green-400" size={18} />
                                    {feature.text}
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Right - Stats Grid */}
                    <div className="flex-1 grid grid-cols-2 gap-4 w-full content-center">
                        {data.stats.map((stat) => (
                            <div key={stat.id} className="stat-card">
                                <span className={`stat-value ${stat.color}`}>
                                    {stat.value}
                                </span>
                                <span className="stat-label">{stat.label}</span>
                            </div>
                        ))}
                    </div>

                </div>
            </section>
        </div>
    )
}

export default About