import React from 'react';
import { Link } from 'react-router-dom';
import { Cloud, Github, Twitter } from 'lucide-react';

export const Footer: React.FC = () => {
    return (
        <footer className="bg-[#09090b] text-zinc-400 py-12 border-t border-zinc-800">
            <div className="max-w-[1200px] mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
                    {/* Brand */}
                    <div className="col-span-1 md:col-span-1">
                        <div className="flex items-center gap-3 mb-4">
                            <div className="w-8 h-8 bg-zinc-100 rounded-lg flex items-center justify-center">
                                <Cloud size={18} className="text-black" />
                            </div>
                            <span className="text-base font-semibold text-white tracking-tight">CloudPad</span>
                        </div>
                        <p className="text-sm leading-relaxed">
                            Visual infrastructure as code for modern engineering teams. Design, deploy, and manage cloud architecture with ease.
                        </p>
                    </div>

                    {/* Product */}
                    <div>
                        <h4 className="text-white font-semibold mb-4">Product</h4>
                        <ul className="space-y-3 text-sm">
                            <li><Link to="/#features" className="hover:text-white transition-colors">Features</Link></li>
                            <li><Link to="/#pricing" className="hover:text-white transition-colors">Pricing</Link></li>
                            <li><Link to="/contact" className="hover:text-white transition-colors">Enterprise</Link></li>
                        </ul>
                    </div>

                    {/* Resources */}
                    <div>
                        <h4 className="text-white font-semibold mb-4">Resources</h4>
                        <ul className="space-y-3 text-sm">
                            <li><Link to="/contact" className="hover:text-white transition-colors">Help Center</Link></li>
                            <li><Link to="/contact" className="hover:text-white transition-colors">API Reference</Link></li>
                            <li><Link to="/contact" className="hover:text-white transition-colors">Community</Link></li>
                        </ul>
                    </div>

                    {/* Legal */}
                    <div>
                        <h4 className="text-white font-semibold mb-4">Legal</h4>
                        <ul className="space-y-3 text-sm">
                            <li>
                                <Link to="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
                            </li>
                            <li>
                                <Link to="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
                            </li>
                            <li><a href="#" className="hover:text-white transition-colors">Security</a></li>
                        </ul>
                    </div>
                </div>

                <div className="pt-8 border-t border-zinc-800 flex flex-col md:flex-row justify-between items-center gap-4 text-sm">
                    <p>© {new Date().getFullYear()} CloudPad Inc. All rights reserved.</p>
                    <div className="flex gap-6">
                        <a href="#" className="hover:text-white transition-colors">
                            <Github size={20} />
                        </a>
                        <a href="#" className="hover:text-white transition-colors">
                            <Twitter size={20} />
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    );
};
