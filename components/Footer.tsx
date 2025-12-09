import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-amber-900 text-amber-100/60 py-12 mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-center md:text-left">
            <h4 className="text-xl font-bold text-white mb-2">TravelCompass</h4>
            <p className="text-sm">让每一次出发都充满期待，让每一段旅程都值得铭记。</p>
          </div>
          
          <div className="flex gap-6 text-sm">
            <a href="#" className="hover:text-white transition-colors">关于我们</a>
            <a href="#" className="hover:text-white transition-colors">免责声明</a>
            <a href="#" className="hover:text-white transition-colors">联系方式</a>
          </div>
        </div>
        
        <div className="border-t border-amber-800 mt-8 pt-8 text-center text-xs">
          <p>© {new Date().getFullYear()} TravelCompass Navigation. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;