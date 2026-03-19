import React from 'react';
import { Mail, Phone, Headphones, Linkedin, Twitter, Facebook, Instagram } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-[#1f1f1f] text-[#a0a0a0] font-sans py-12 px-8">
      <div className="max-w-7xl mx-auto">
        
        {/* Top Grid Section */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          
          {/* Column 1 */}
          <div>
            <h3 className="text-white text-lg font-semibold mb-6">Get To Know Us</h3>
            <ul className="space-y-3">
              <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Press Releases</a></li>
            </ul>
          </div>

          {/* Column 2 */}
          <div>
            <h3 className="text-white text-lg font-semibold mb-6">Let Us Help You</h3>
            <ul className="space-y-3">
              <li><a href="#" className="hover:text-white transition-colors">Your Account</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white transition-colors">APP Download</a></li>
              <li className="flex items-center space-x-2">
                <a href="#" className="hover:text-white transition-colors">Helpline</a>
                <Headphones size={16} />
              </li>
            </ul>
          </div>

          {/* Column 3 */}
          <div>
            <h3 className="text-white text-lg font-semibold mb-6">Call At Action</h3>
            <ul className="space-y-3">
              <li><a href="#" className="hover:text-white transition-colors">Create a Profile</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Post a Job</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Subscribe To Job Alerts</a></li>
            </ul>
          </div>

          {/* Column 4 */}
          <div>
            <h3 className="text-white text-lg font-semibold mb-6">Contact Information</h3>
            <ul className="space-y-3">
              <li className="flex items-center space-x-2">
                <Mail size={16} />
                <span>IIITL@GMAIL.COM</span>
              </li>
              <li className="flex items-center space-x-2">
                <Phone size={16} />
                <span>123-456-7890</span>
              </li>
              <li className="leading-relaxed">
                IIIT Lucknow, Chak Ganjaria, Lucknow, Uttar Pradesh, 226002
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar Section */}
        <div className="border-t border-[#333333] pt-6 flex flex-col md:flex-row justify-between items-center text-sm">
          <div className="mb-4 md:mb-0">
            <span>© 2025. </span>
            <span className="text-white font-semibold">Job-Hunt</span>
          </div>
          
          <div className="mb-4 md:mb-0">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <span className="mx-2">|</span>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>

          <div className="flex space-x-4">
            <a href="#" className="hover:text-white transition-colors"><Linkedin size={18} /></a>
            <a href="#" className="hover:text-white transition-colors"><Twitter size={18} /></a>
            <a href="#" className="hover:text-white transition-colors"><Facebook size={18} /></a>
            <a href="#" className="hover:text-white transition-colors"><Instagram size={18} /></a>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;