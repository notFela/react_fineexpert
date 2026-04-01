import React, { useState } from 'react'
import { Phone, Mail, MapPin } from 'lucide-react'
import contactData from '../data/contactData.json'

const iconMap = { Phone, Mail, MapPin }

const Contact = () => {
    const [form, setForm] = useState({
        firstName: '',
        lastName: '',
        email: '',
        service: contactData.services[0],
        message: '',
    })

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value })
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        console.log(form)
    }

    return (
        <div>
            <section id="contact" className="bg-gray-50 py-20 px-6">
                <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-12 items-start">

                    {/* Left */}
                    <div className="flex-1">
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                            Let's Discuss Your Finances
                        </h2>
                        <p className="text-gray-500 text-sm leading-relaxed mb-10 max-w-md">
                            Ready to take the first step towards financial clarity? Fill out the form
                            and our team will reach out within 24 hours.
                        </p>

                        {/* Contact Info */}
                        <ul className="flex flex-col gap-6">
                            {contactData.info.map((item) => {
                                const Icon = iconMap[item.icon]
                                return (
                                    <li key={item.id} className="flex items-start gap-4">
                                        <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center shrink-0">
                                            <Icon className="text-blue-600" size={18} />
                                        </div>
                                        <div>
                                            <p className="font-semibold text-gray-900 text-sm">{item.label}</p>
                                            {item.lines.map((line, i) => (
                                                <p key={i} className="text-gray-500 text-sm">{line}</p>
                                            ))}
                                        </div>
                                    </li>
                                )
                            })}
                        </ul>
                    </div>

                    {/* Right - Form */}
                    <div className="flex-1 w-full bg-white border border-gray-200 rounded-2xl p-8 shadow-sm">
                        <form onSubmit={handleSubmit} className="flex flex-col gap-5">

                            {/* First & Last Name */}
                            <div className="flex flex-col md:flex-row gap-4">
                                <div className="flex-1 flex flex-col gap-1">
                                    <label className="text-xs font-medium text-gray-600">First Name</label>
                                    <input
                                        type="text"
                                        name="firstName"
                                        placeholder="John"
                                        value={form.firstName}
                                        onChange={handleChange}
                                        className="border border-gray-200 rounded-lg px-4 py-2.5 text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>
                                <div className="flex-1 flex flex-col gap-1">
                                    <label className="text-xs font-medium text-gray-600">Last Name</label>
                                    <input
                                        type="text"
                                        name="lastName"
                                        placeholder="Doe"
                                        value={form.lastName}
                                        onChange={handleChange}
                                        className="border border-gray-200 rounded-lg px-4 py-2.5 text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>
                            </div>

                            {/* Email */}
                            <div className="flex flex-col gap-1">
                                <label className="text-xs font-medium text-gray-600">Email Address</label>
                                <input
                                    type="email"
                                    name="email"
                                    placeholder="john@company.com"
                                    value={form.email}
                                    onChange={handleChange}
                                    className="border border-gray-200 rounded-lg px-4 py-2.5 text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                />
                            </div>

                            {/* Service Interest */}
                            <div className="flex flex-col gap-1">
                                <label className="text-xs font-medium text-gray-600">Service Interest</label>
                                <select
                                    name="service"
                                    value={form.service}
                                    onChange={handleChange}
                                    className="border border-gray-200 rounded-lg px-4 py-2.5 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                >
                                    {contactData.services.map((service, i) => (
                                        <option key={i} value={service}>{service}</option>
                                    ))}
                                </select>
                            </div>

                            {/* Message */}
                            <div className="flex flex-col gap-1">
                                <label className="text-xs font-medium text-gray-600">Message</label>
                                <textarea
                                    name="message"
                                    placeholder="How can we help you?"
                                    rows={5}
                                    value={form.message}
                                    onChange={handleChange}
                                    className="border border-gray-200 rounded-lg px-4 py-2.5 text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-y"
                                />
                            </div>

                            {/* Submit */}
                            <button
                                type="submit"
                                className="w-full bg-blue-600 text-white py-3 rounded-xl font-semibold text-sm hover:bg-blue-700 transition-colors"
                            >
                                Send Message
                            </button>

                        </form>
                    </div>

                </div>
            </section>
        </div>
    )
}

export default Contact