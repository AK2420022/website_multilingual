import React from 'react';
import { motion } from 'framer-motion';
import { Cpu, Mail, Phone, MapPin, ArrowUp } from 'lucide-react';

const Footer = () => {
  const footerLinks = {
    'Solutions': [
      'Agriculture Robotics',
      'Manufacturing Automation',
      'Healthcare Innovation',
      'Custom Solutions'
    ],
    'Company': [
      'About Us',
      'Our Team',
      'Careers',
      'Press & Media'
    ],
    'Resources': [
      'Documentation',
      'Case Studies',
      'Blog',
      'Support Center'
    ],
    'Legal': [
      'Privacy Policy',
      'Terms of Service',
      'Security',
      'Compliance'
    ]
  };

  return (
    <footer className="bg-secondary-900 relative overflow-hidden">
      {/* Background Pattern */}
        {/* Bottom Bar */}
        <div className="border-t border-secondary-700 py-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row justify-end items-center space-y-4 md:space-y-0">
              <motion.p
                className="text-secondary-400 text-sm"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                © 2025 Reksai Robotics. All rights reserved.
              </motion.p>
            </div>
          </div>
        </div>
    </footer>
  );
};

export default Footer;
