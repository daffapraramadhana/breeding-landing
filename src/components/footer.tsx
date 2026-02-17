"use client";

import { useLanguage } from "./language-provider";

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="bg-gray-950 text-gray-400 py-16 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <a href="#" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center">
                <span className="text-white font-bold text-sm">B</span>
              </div>
              <span className="text-xl font-bold text-white">
                Breed<span className="text-emerald-500">Smart</span>
              </span>
            </a>
            <p className="text-sm leading-relaxed max-w-xs">
              {t.footer.description}
            </p>
          </div>

          {/* Product */}
          <div>
            <h3 className="text-sm font-semibold text-white mb-4">{t.footer.product}</h3>
            <ul className="space-y-3 text-sm">
              <li><a href="#features" className="hover:text-emerald-400 transition-colors">{t.footer.links.features}</a></li>
              <li><a href="#" className="hover:text-emerald-400 transition-colors">{t.footer.links.pricing}</a></li>
              <li><a href="#" className="hover:text-emerald-400 transition-colors">{t.footer.links.integrations}</a></li>
              <li><a href="#" className="hover:text-emerald-400 transition-colors">{t.footer.links.changelog}</a></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-sm font-semibold text-white mb-4">{t.footer.company}</h3>
            <ul className="space-y-3 text-sm">
              <li><a href="#" className="hover:text-emerald-400 transition-colors">{t.footer.links.about}</a></li>
              <li><a href="#" className="hover:text-emerald-400 transition-colors">{t.footer.links.blog}</a></li>
              <li><a href="#" className="hover:text-emerald-400 transition-colors">{t.footer.links.careers}</a></li>
              <li><a href="#" className="hover:text-emerald-400 transition-colors">{t.footer.links.contact}</a></li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="text-sm font-semibold text-white mb-4">{t.footer.legal}</h3>
            <ul className="space-y-3 text-sm">
              <li><a href="#" className="hover:text-emerald-400 transition-colors">{t.footer.links.privacy}</a></li>
              <li><a href="#" className="hover:text-emerald-400 transition-colors">{t.footer.links.terms}</a></li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-gray-800 text-center text-sm">
          <p>&copy; {new Date().getFullYear()} BreedSmart. {t.footer.copyright}</p>
        </div>
      </div>
    </footer>
  );
}
