import React from 'react';
import { Footer } from '../../components/layout/Footer';
import { PublicNavbar } from '../../components/layout/PublicNavbar';


export const Terms: React.FC = () => {
    return (
        <div className="h-screen overflow-y-auto bg-white font-sans text-zinc-950 flex flex-col">
            <PublicNavbar />

            <main className="flex-grow max-w-[800px] mx-auto px-6 py-12">
                <h1 className="text-3xl font-bold mb-8">Terms of Service</h1>

                <div className="prose prose-zinc max-w-none space-y-6 text-zinc-600">
                    <p>Last updated: December 5, 2025</p>

                    <section>
                        <h2 className="text-xl font-semibold text-zinc-900 mb-3">1. Acceptance of Terms</h2>
                        <p>By accessing and using CloudPad ("Service"), you agree to accept and be bound by these Terms of Service. If you do not agree to these terms, please do not use our Service.</p>
                    </section>

                    <section>
                        <h2 className="text-xl font-semibold text-zinc-900 mb-3">2. Description of Service</h2>
                        <p>CloudPad provides a visual infrastructure-as-code platform that allows users to design, deploy, and manage cloud infrastructure using a drag-and-drop interface.</p>
                    </section>

                    <section>
                        <h2 className="text-xl font-semibold text-zinc-900 mb-3">3. User Accounts</h2>
                        <p>To access certain features of the Service, you must register for an account. You agree to provide accurate, current, and complete information during the registration process and to keep this information up to date.</p>
                    </section>

                    <section>
                        <h2 className="text-xl font-semibold text-zinc-900 mb-3">4. Usage Limits</h2>
                        <p>We reserve the right to enforce quotas and usage limits on the Service, including but not limited to the number of projects, resources managed, and API calls.</p>
                    </section>

                    <section>
                        <h2 className="text-xl font-semibold text-zinc-900 mb-3">5. Intellectual Property</h2>
                        <p>The Service and its original content, features, and functionality are owned by CloudPad and are protected by international copyright, trademark, patent, trade secret, and other intellectual property or proprietary rights laws.</p>
                    </section>

                    <section>
                        <h2 className="text-xl font-semibold text-zinc-900 mb-3">6. Disclaimer</h2>
                        <p>Your use of the Service is at your sole risk. The Service is provided on an "AS IS" and "AS AVAILABLE" basis. The Service is provided without warranties of any kind.</p>
                    </section>
                </div>
            </main>

            <Footer />
        </div>
    );
};
