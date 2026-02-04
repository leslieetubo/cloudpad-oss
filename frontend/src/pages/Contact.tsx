import React, { useState } from 'react';
import { Mail, MessageSquare, CheckCircle2, ArrowRight } from 'lucide-react';
import { PublicNavbar } from '../components/layout/PublicNavbar';
import { Footer } from '../components/layout/Footer';
import { SEO } from '../components/seo/SEO';
import { toast } from 'sonner';
import { contactService } from '../services/api';

export const Contact: React.FC = () => {
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        message: ''
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        try {
            await contactService.sendMessage({
                first_name: formData.firstName,
                last_name: formData.lastName,
                email: formData.email,
                message: formData.message
            });
            toast.success("Message sent successfully!");
            setIsSuccess(true);
            setFormData({ firstName: '', lastName: '', email: '', message: '' });
        } catch (error) {
            console.error(error);
            toast.error("Failed to send message. Please try again.");
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    return (
        <div className="h-screen overflow-y-auto bg-white text-zinc-950 font-sans selection:bg-zinc-200 selection:text-zinc-900 flex flex-col">
            <SEO
                title="Contact Support"
                description="Get in touch with the CloudPad team for support, enterprise inquiries, or general questions."
            />
            <PublicNavbar />

            <main className="flex-grow pt-24 pb-20 px-6">
                <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20">

                    {/* Left Column: Info */}
                    <div>
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-zinc-200 bg-zinc-50 text-zinc-600 text-sm font-medium mb-8">
                            <span className="relative flex h-2 w-2">
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-zinc-900"></span>
                            </span>
                            Support & Sales
                        </div>

                        <h1 className="text-5xl font-bold tracking-tight text-zinc-900 mb-6">Let's start a conversation.</h1>
                        <p className="text-xl text-zinc-500 mb-12 leading-relaxed max-w-lg">
                            Whether you need help with your infrastructure, have questions about our enterprise plans, or just want to say hello.
                        </p>

                        <div className="space-y-8">
                            <div className="flex items-start gap-4 p-6 border border-zinc-200 bg-zinc-50/50 hover:bg-white hover:shadow-md transition-all duration-300 rounded-xl">
                                <div className="p-3 bg-zinc-900 text-white rounded-lg">
                                    <Mail size={24} />
                                </div>
                                <div>
                                    <h3 className="text-lg font-bold text-zinc-900 mb-1">Email Us</h3>
                                    <p className="text-zinc-500 text-sm mb-2">For general inquiries and support.</p>
                                    <a href="mailto:support@cloudpad.engineer" className="text-zinc-900 font-medium underline decoration-1 underline-offset-4 hover:decoration-2">support@cloudpad.engineer</a>
                                </div>
                            </div>

                            <div className="flex items-start gap-4 p-6 border border-zinc-200 bg-zinc-50/50 hover:bg-white hover:shadow-md transition-all duration-300 rounded-xl">
                                <div className="p-3 bg-zinc-900 text-white rounded-lg">
                                    <MessageSquare size={24} />
                                </div>
                                <div>
                                    <h3 className="text-lg font-bold text-zinc-900 mb-1">Live Chat</h3>
                                    <p className="text-zinc-500 text-sm mb-2">Available Mon-Fri, 9am - 5pm EST.</p>
                                    <span className="text-zinc-400 font-medium text-sm">Coming Soon</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Column: Form */}
                    <div className="lg:pt-10">
                        <div className="p-8 md:p-10 border border-zinc-200 bg-white shadow-xl relative overflow-hidden rounded-2xl">
                            {/* Decorative Corner */}
                            <div className="absolute top-0 right-0 w-20 h-20 bg-zinc-50 -z-10 rounded-bl-[100px]"></div>

                            {isSuccess ? (
                                <div className="h-full flex flex-col items-center justify-center text-center py-20 animate-in fade-in zoom-in duration-300">
                                    <div className="w-16 h-16 bg-green-100 text-green-600 flex items-center justify-center rounded-full mb-6">
                                        <CheckCircle2 size={32} />
                                    </div>
                                    <h3 className="text-2xl font-bold text-zinc-900 mb-2">Message Sent!</h3>
                                    <p className="text-zinc-500 max-w-xs mx-auto">
                                        Thank you for reaching out. We'll get back to you within 24 hours.
                                    </p>
                                    <button
                                        onClick={() => setIsSuccess(false)}
                                        className="mt-8 text-zinc-900 font-medium hover:underline underline-offset-4"
                                    >
                                        Send another message
                                    </button>
                                </div>
                            ) : (
                                <form onSubmit={handleSubmit} className="space-y-6">
                                    <h3 className="text-xl font-bold text-zinc-900 mb-6">Send us a message</h3>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div className="space-y-2">
                                            <label className="text-sm font-medium text-zinc-700">First Name</label>
                                            <input
                                                type="text"
                                                name="firstName"
                                                required
                                                value={formData.firstName}
                                                onChange={handleChange}
                                                className="w-full px-4 py-3 bg-zinc-50 border border-zinc-200 focus:outline-none focus:ring-2 focus:ring-zinc-900 focus:border-transparent transition-all rounded-lg"
                                                placeholder="Jane"
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-sm font-medium text-zinc-700">Last Name</label>
                                            <input
                                                type="text"
                                                name="lastName"
                                                required
                                                value={formData.lastName}
                                                onChange={handleChange}
                                                className="w-full px-4 py-3 bg-zinc-50 border border-zinc-200 focus:outline-none focus:ring-2 focus:ring-zinc-900 focus:border-transparent transition-all rounded-lg"
                                                placeholder="Doe"
                                            />
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-zinc-700">Email</label>
                                        <input
                                            type="email"
                                            name="email"
                                            required
                                            value={formData.email}
                                            onChange={handleChange}
                                            className="w-full px-4 py-3 bg-zinc-50 border border-zinc-200 focus:outline-none focus:ring-2 focus:ring-zinc-900 focus:border-transparent transition-all rounded-lg"
                                            placeholder="jane@company.com"
                                        />
                                    </div>

                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-zinc-700">Message</label>
                                        <textarea
                                            name="message"
                                            required
                                            rows={5}
                                            value={formData.message}
                                            onChange={handleChange}
                                            className="w-full px-4 py-3 bg-zinc-50 border border-zinc-200 focus:outline-none focus:ring-2 focus:ring-zinc-900 focus:border-transparent transition-all resize-none rounded-lg"
                                            placeholder="How can we help you?"
                                        />
                                    </div>

                                    <button
                                        type="submit"
                                        disabled={isSubmitting}
                                        className="w-full py-4 bg-zinc-900 text-white font-bold text-lg hover:bg-zinc-800 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2 group rounded-xl"
                                    >
                                        {isSubmitting ? 'Sending...' : 'Send Message'}
                                        {!isSubmitting && <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />}
                                    </button>
                                </form>
                            )}
                        </div>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
};
