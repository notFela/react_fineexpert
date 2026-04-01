import React from 'react'
import { Calculator } from 'lucide-react'

const Footer = () => {
    return (
        <footer className="bg-[#0d1b2e] text-white px-6 py-16">
            <div className="max-w-7xl mx-auto">

                {/* Top Grid */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">

                    {/* Brand */}
                    <div className="flex flex-col gap-4">
                        <div className="flex items-center gap-2 font-semibold text-lg">
                            <div className="w-8 h-8 bg-blue-500 rounded-md flex items-center justify-center">
                                <Calculator size={16} />
                            </div>
                            FinExpert
                        </div>
                        <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
                            Professional accounting services you can trust. Helping businesses grow since 2008.
                        </p>
                    </div>

                    {/* Services */}
                    <div className="flex flex-col gap-4">
                        <h4 className="font-semibold text-white text-sm">Services</h4>
                        <ul className="flex flex-col gap-2">
                            <li><a href="#" className="text-gray-400 text-sm hover:text-white transition-colors">Tax Planning</a></li>
                            <li><a href="#" className="text-gray-400 text-sm hover:text-white transition-colors">Bookkeeping</a></li>
                            <li><a href="#" className="text-gray-400 text-sm hover:text-white transition-colors">Audit Support</a></li>
                            <li><a href="#" className="text-gray-400 text-sm hover:text-white transition-colors">Payroll</a></li>
                        </ul>
                    </div>

                    {/* Company */}
                    <div className="flex flex-col gap-4">
                        <h4 className="font-semibold text-white text-sm">Company</h4>
                        <ul className="flex flex-col gap-2">
                            <li><a href="#" className="text-gray-400 text-sm hover:text-white transition-colors">About Us</a></li>
                            <li><a href="#" className="text-gray-400 text-sm hover:text-white transition-colors">Careers</a></li>
                            <li><a href="#" className="text-gray-400 text-sm hover:text-white transition-colors">Blog</a></li>
                            <li><a href="#" className="text-gray-400 text-sm hover:text-white transition-colors">Contact</a></li>
                        </ul>
                    </div>

                    {/* Legal */}
                    <div className="flex flex-col gap-4">
                        <h4 className="font-semibold text-white text-sm">Legal</h4>
                        <ul className="flex flex-col gap-2">
                            <li><a href="#" className="text-gray-400 text-sm hover:text-white transition-colors">Privacy Policy</a></li>
                            <li><a href="#" className="text-gray-400 text-sm hover:text-white transition-colors">Terms of Service</a></li>
                            <li><a href="#" className="text-gray-400 text-sm hover:text-white transition-colors">Cookie Policy</a></li>
                        </ul>
                    </div>

                </div>

                {/* Divider */}
                <div className="border-t border-white/10 pt-6">
                    <p className="text-center text-gray-400 text-sm">
                        © 2026 FinExpert Accounting. All rights reserved.
                    </p>
                </div>

            </div>
        </footer>
    )
}

export default Footer