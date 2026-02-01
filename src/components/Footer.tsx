// "use client";

// import Link from "next/link";

// const nav = [
//   { href: "/", label: "Home" },
//   { href: "/grades", label: "Grades" },
//   { href: "/parent-dashboard", label: "Progress" },
// ];

// const social = [
//   {
//     href: "https://instagram.com/kariemgerges",
//     label: "Instagram",
//     icon: (
//       <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden>
//         <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
//       </svg>
//     ),
//   },
//   {
//     href: "https://github.com/kariemgerges",
//     label: "GitHub",
//     icon: (
//       <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden>
//         <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
//       </svg>
//     ),
//   },
//   {
//     href: "https://linkedin.com/in/kariemgerges",
//     label: "LinkedIn",
//     icon: (
//       <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden>
//         <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
//       </svg>
//     ),
//   },
// ];

// export function Footer() {
//   return (
//     <footer
//       className="w-full border-t border-white/20 bg-white/65 dark:bg-zinc-950/65 supports-[backdrop-filter]:bg-white/50 dark:supports-[backdrop-filter]:bg-zinc-950/50 backdrop-blur-2xl backdrop-saturate-150"
//       style={{
//         fontFamily:
//           "-apple-system, BlinkMacSystemFont, 'SF Pro Display', 'SF Pro Text', system-ui, sans-serif",
//       }}
//     >
//       <div className="mx-auto max-w-6xl px-5 py-10 sm:px-6">
//         {/* Top row: brand + nav pill + social */}
//         <div className="flex flex-col items-center gap-8 sm:flex-row sm:justify-between">
//           {/* Brand — same as header */}
//           <Link
//             href="/"
//             className="flex items-center gap-2.5 outline-none transition-opacity hover:opacity-90 focus-visible:opacity-90"
//             aria-label="Math IT — Home"
//           >
//             <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white shadow-lg shadow-emerald-500/25">
//               <svg
//                 viewBox="0 0 24 24"
//                 fill="none"
//                 stroke="currentColor"
//                 strokeWidth="2"
//                 strokeLinecap="round"
//                 strokeLinejoin="round"
//                 className="h-4 w-4"
//               >
//                 <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
//                 <circle cx="12" cy="12" r="3" />
//               </svg>
//             </span>
//             <span className="text-[1.0625rem] font-semibold tracking-tight text-zinc-900 dark:text-white">
//               Math IT
//             </span>
//           </Link>

//           {/* Nav — pill style like header */}
//           <nav
//             className="relative flex items-center gap-1 rounded-full bg-emerald-50/90 p-1.5 dark:bg-emerald-950/60"
//             aria-label="Footer navigation"
//           >
//             {nav.map(({ href, label }) => (
//               <Link
//                 key={href}
//                 href={href}
//                 className="relative flex min-h-[40px] min-w-[44px] items-center justify-center rounded-full px-4 text-[0.8125rem] font-semibold text-zinc-700 transition-colors duration-200 hover:bg-white/80 hover:text-zinc-900 dark:text-zinc-300 dark:hover:bg-white/10 dark:hover:text-white"
//               >
//                 {label}
//               </Link>
//             ))}
//           </nav>

//           {/* Social links */}
//           <div className="flex items-center gap-3" aria-label="Social links">
//             {social.map(({ href, label, icon }) => (
//               <a
//                 key={label}
//                 href={href}
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50/90 text-zinc-600 transition-colors hover:bg-emerald-500 hover:text-white dark:bg-emerald-950/60 dark:text-zinc-400 dark:hover:bg-emerald-500 dark:hover:text-white"
//                 aria-label={label}
//               >
//                 {icon}
//               </a>
//             ))}
//           </div>
//         </div>

//         {/* Bottom: made with love + tagline */}
//         <div className="mt-8 flex flex-col items-center gap-2 border-t border-white/20 pt-8 text-center sm:flex-row sm:justify-center sm:gap-4">
//           <p className="text-sm text-zinc-600 dark:text-zinc-400">
//             Made with <span className="text-red-500" aria-hidden>❤️</span> by{" "}
//             <a
//               href="https://github.com/kariemgerges"
//               target="_blank"
//               rel="noopener noreferrer"
//               className="font-semibold text-zinc-900 hover:text-emerald-600 dark:text-white dark:hover:text-emerald-400"
//             >
//               Kariem Gerges
//             </a>
//           </p>
//           <span className="hidden text-zinc-400 sm:inline" aria-hidden>
//             ·
//           </span>
//           <p className="text-xs text-zinc-500 dark:text-zinc-500">
//             Math practice for kindergarten through 5th grade, aligned with
//             Indiana Math Standards. Free to use.
//           </p>
//         </div>
//       </div>
//     </footer>
//   );
// }
'use client';
import { motion } from 'framer-motion';
import { Github, Linkedin, Mail } from 'lucide-react';
import Link from 'next/link';

interface PortfolioFooterProps {
    ownerName: string;
}

export const Footer: React.FC<PortfolioFooterProps> = ({ ownerName }) => {
    const currentYear = new Date().getFullYear();

    const socialLinks = [
        {
            name: 'GitHub',
            href: 'https://github.com/kariemGerges',
            icon: Github,
        },
        {
            name: 'LinkedIn',
            href: 'https://www.linkedin.com/in/kariem-gerges-458294195/',
            icon: Linkedin,
        },
        {
            name: 'Email',
            href: 'mailto:kariem.gerges@outlook.com',
            icon: Mail,
        },
    ];

    const navLinks = [
        { label: 'Home', id: 'home', href: '/home' },
        { label: 'Grade', id: 'grade', href: '/grades' },
        { label: 'Progress', id: 'progress', href: '/parent-dashboard' },
        { label: 'Portfolio', id: 'portfolio', href: 'https://kariemgerges.vercel.app' },
    ];

    return (
        <footer className="relative bg-black/80 backdrop-blur-sm border-t border-gray-800 overflow-hidden">
            <div className="relative max-w-7xl mx-auto px-6 lg:px-8 py-16">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-12">
                    {/* Brand Section */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ 
                            duration: 0.6,
                            ease: [0.16, 1, 0.3, 1]
                        }}
                        className="md:col-span-4"
                    >
                        <h3 className="text-2xl font-light mb-4 bg-gradient-to-r from-emerald-400 to-orange-400 bg-clip-text text-transparent tracking-tight">
                            {ownerName}
                        </h3>
                        <p className="text-base text-gray-300 font-light leading-relaxed mb-6">
                        Math practice for kindergarten through 5th grade, aligned with Indiana state Math Standards. Free to use.
                        </p>
                        
                        {/* Social Links */}
                        <div className="flex gap-3">
                            {socialLinks.map((social, index) => {
                                const Icon = social.icon;
                                return (
                                    <motion.a
                                        key={social.name}
                                        href={social.href}
                                        target={social.href.startsWith('mailto:') ? undefined : '_blank'}
                                        rel={social.href.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
                                        aria-label={`Link to ${social.name}`}
                                        initial={{ opacity: 0, scale: 0.8 }}
                                        whileInView={{ opacity: 1, scale: 1 }}
                                        viewport={{ once: true }}
                                        transition={{ 
                                            duration: 0.4, 
                                            delay: index * 0.1,
                                            ease: [0.16, 1, 0.3, 1]
                                        }}
                                        whileHover={{ scale: 1.1, rotate: 5 }}
                                        whileTap={{ scale: 0.95 }}
                                        className="p-3 rounded-full bg-gradient-to-br from-emerald-900/30 to-orange-900/30 hover:from-emerald-800/40 hover:to-orange-800/40 transition-all border border-emerald-800/50"
                                    >
                                        <Icon className="w-5 h-5 text-emerald-400" />
                                    </motion.a>
                                );
                            })}
                        </div>
                    </motion.div>

                    {/* Navigation Section */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ 
                            duration: 0.6, 
                            delay: 0.1,
                            ease: [0.16, 1, 0.3, 1]
                        }}
                        className="md:col-span-4"
                    >
                        <h4 className="text-sm font-light text-emerald-400 text-bold uppercase tracking-wide mb-6">
                            Navigation
                        </h4>
                        <nav className="space-y-4">
                            {navLinks.map((link, index) => (
                                <motion.div
                                    key={link.id}
                                    initial={{ opacity: 0, x: -20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ 
                                        delay: 0.1 + index * 0.05,
                                        duration: 0.4
                                    }}
                                >
                                    <Link
                                        href={link.href}
                                        className="block text-base text-gray-300 hover:bg-gradient-to-r hover:from-emerald-400 hover:to-orange-400 hover:bg-clip-text hover:text-transparent font-light transition-all duration-300"
                                    >
                                        {link.label}
                                    </Link>
                                </motion.div>
                            ))}
                        </nav>
                    </motion.div>

                    {/* Contact Section */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ 
                            duration: 0.6, 
                            delay: 0.2,
                            ease: [0.16, 1, 0.3, 1]
                        }}
                        className="md:col-span-4"
                    >
                        <h4 className="text-sm font-light text-emerald-400 text-bold uppercase tracking-wide mb-6">
                            Contact
                        </h4>
                        <div className="space-y-4">
                            <a
                                href="mailto:kariem.gerges@outlook.com"
                                className="block text-base text-gray-300 hover:bg-gradient-to-r hover:from-emerald-400 hover:to-orange-400 hover:bg-clip-text hover:text-transparent font-light transition-all duration-300 break-all"
                            >
                                kariem.gerges@outlook.com
                            </a>
                            <p className="text-sm text-gray-400 font-light leading-relaxed">
                                Available for enterprise projects and strategic consulting engagements.
                            </p>
                        </div>
                    </motion.div>
                </div>

                {/* Bottom Section */}
                <div className="pt-8 border-t border-gray-800">
                    <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
                        <motion.div
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ 
                                duration: 0.6,
                                ease: [0.16, 1, 0.3, 1]
                            }}
                            className="text-sm text-gray-400 font-light"
                        >
                            &copy; {currentYear} {ownerName}. All rights reserved.
                        </motion.div>
                        <motion.div
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ 
                                duration: 0.6, 
                                delay: 0.2,
                                ease: [0.16, 1, 0.3, 1]
                            }}
                            className="text-sm text-gray-400 font-light"
                        >
                            Built with ❤️ by 
                            <a href="https://kariemgerges.vercel.app" className="text-emerald-400 hover:text-emerald-300 transition-colors"> Kariem Gerges</a>
                        </motion.div>
                    </div>
                </div>
            </div>
        </footer>
    );
};