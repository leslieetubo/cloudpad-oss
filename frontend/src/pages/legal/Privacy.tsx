import React from 'react';
import { Footer } from '../../components/layout/Footer';
import { PublicNavbar } from '../../components/layout/PublicNavbar';


export const Privacy: React.FC = () => {
    return (
        <div className="h-screen overflow-y-auto bg-white font-sans text-zinc-950 flex flex-col">
            <PublicNavbar />

            <main className="flex-grow max-w-[800px] mx-auto px-6 py-12">
                <h1 className="text-3xl font-bold mb-8">Privacy Policy</h1>

                <div className="prose prose-zinc max-w-none space-y-6 text-zinc-600">
                    <p>Last updated: December 5, 2025</p>

                    <section>
                        <h2 className="text-xl font-semibold text-zinc-900 mb-3">1. Information We Collect</h2>
                        <p>We collect information you provide directly to us when you create an account, create projects, or communicate with us. This includes:</p>
                        <ul className="list-disc pl-5 space-y-2 mt-2">
                            <li>Account information (name, email)</li>
                            <li>Project data (infrastructure configurations, diagrams)</li>
                            <li>Usage data (how you interact with our Service)</li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-xl font-semibold text-zinc-900 mb-3">2. How We Use Your Information</h2>
                        <p>We use the information we collect to:</p>
                        <ul className="list-disc pl-5 space-y-2 mt-2">
                            <li>Provide, maintain, and improve our Service;</li>
                            <li>Process transactions and manage your account;</li>
                            <li>Send you technical notices, updates, security alerts, and support messages.</li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-xl font-semibold text-zinc-900 mb-3">3. Data Storage and Security</h2>
                        <p>We use industry-standard measures to protect your data. Your infrastructure state files and sensitive configurations are encrypted at rest.</p>
                    </section>

                    <section>
                        <h2 className="text-xl font-semibold text-zinc-900 mb-3">4. Third-Party Services</h2>
                        <p>We may use third-party service providers to help us provide the Service, such as hosting providers (AWS) and payment processors (Stripe). These providers have access to your personal information only to perform these tasks on our behalf.</p>
                    </section>

                    <section>
                        <h2 className="text-xl font-semibold text-zinc-900 mb-3">5. Contact Us</h2>
                        <p>If you have any questions about this Privacy Policy, please contact us at support@cloudpad.dev.</p>
                    </section>
                </div>
            </main>

            <Footer />
        </div>
    );
};
