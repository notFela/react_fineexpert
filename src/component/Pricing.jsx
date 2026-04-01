import React from 'react'
import { CheckCircle } from 'lucide-react'
import plans from '../data/pricingData.json'

const Pricing = () => {
    return (
        <div>
            <section id="pricing" className="bg-slate-100 py-20 px-6">
                <div className="max-w-7xl mx-auto">

                    {/* Header */}
                    <div className="text-center mb-12">
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                            Simple, Transparent Pricing
                        </h2>
                        <p className="mt-2 text-gray-500 text-sm">
                            No hidden fees. Choose a plan that fits your business size.
                        </p>
                    </div>

                    {/* Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
                        {plans.map((plan) => (
                            <div
                                key={plan.id}
                                className={`relative bg-white rounded-2xl p-8 flex flex-col gap-6 
                                ${plan.popular
                                        ? 'border-2 border-blue-600 shadow-xl scale-105'
                                        : 'border border-gray-200 shadow-sm'
                                    }`}
                            >
                                {/* Popular Badge */}
                                {plan.popular && (
                                    <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                                        <span className="bg-blue-600 text-white text-xs font-semibold px-4 py-1.5 rounded-full">
                                            Most Popular
                                        </span>
                                    </div>
                                )}

                                {/* Plan Name */}
                                <h3 className="text-lg font-bold text-gray-900">{plan.name}</h3>

                                {/* Price */}
                                <div className="flex items-end gap-1">
                                    <span className={`font-bold text-gray-900 ${plan.price === 'Custom' ? 'text-4xl' : 'text-5xl'}`}>
                                        {plan.price}
                                    </span>
                                    {plan.period && (
                                        <span className="text-gray-400 text-sm mb-1">{plan.period}</span>
                                    )}
                                </div>

                                {/* Features */}
                                <ul className="flex flex-col gap-3">
                                    {plan.features.map((feature, index) => (
                                        <li key={index} className="flex items-center gap-2 text-sm text-gray-600">
                                            <CheckCircle className="text-blue-500 shrink-0" size={16} />
                                            {feature}
                                        </li>
                                    ))}
                                </ul>

                                {/* Button */}
                                <button
                                    className={`mt-auto w-full py-3 rounded-xl font-semibold text-sm transition-colors
                                    ${plan.popular
                                            ? 'bg-blue-600 text-white hover:bg-blue-700'
                                            : 'border border-blue-600 text-blue-600 hover:bg-blue-50'
                                        }`}
                                >
                                    Choose Plan
                                </button>
                            </div>
                        ))}
                    </div>

                </div>
            </section>
        </div>
    )
}

export default Pricing