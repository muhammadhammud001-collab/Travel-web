import { SITE_ASSETS } from '../data/siteAssets';
import {
  CONTACT_INFO,
  FOOTER_DISCOVER,
  FOOTER_PACKAGES_COL_1,
  FOOTER_PACKAGES_COL_2,
} from '../data/siteContent';

interface FooterProps {
  onNavigate: (href: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    onNavigate(href);
  };

  return (
    <footer className="bg-black w-full py-12 sm:py-16 text-white">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-12 lg:px-[100px]">
        <div className="flex flex-col lg:flex-row justify-between items-start gap-10 lg:gap-8">
          {/* Left Menu Columns */}
          <div className="w-full lg:w-[60%] xl:w-[62%] grid grid-cols-2 sm:grid-cols-3 gap-x-6 gap-y-8 sm:gap-6 items-start">
            {/* Jelajahi */}
            <div className="flex flex-col gap-3">
              <div className="text-[16px] font-bold leading-[1.2] text-white">
                Jelajahi
              </div>
              <div className="flex flex-col gap-2">
                {FOOTER_DISCOVER.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={(e) => handleLink(e, item.href)}
                    className="text-[15px] sm:text-[16px] font-normal leading-[1.3] py-0.5 text-[#9a9a9a] hover:text-white transition-colors duration-200"
                  >
                    {item.label}
                  </a>
                ))}
              </div>
            </div>

            {/* Paket (grouped cleanly on mobile, 2 columns aligned on sm+) */}
            <div className="sm:col-span-2 flex flex-col gap-3">
              <div className="text-[16px] font-bold leading-[1.2] text-white">
                Paket
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2">
                <div className="flex flex-col gap-2">
                  {FOOTER_PACKAGES_COL_1.map((item) => (
                    <a
                      key={item.href}
                      href={item.href}
                      onClick={(e) => handleLink(e, item.href)}
                      className="text-[15px] sm:text-[16px] font-normal leading-[1.3] py-0.5 text-[#9a9a9a] hover:text-white transition-colors duration-200"
                    >
                      {item.label}
                    </a>
                  ))}
                </div>
                <div className="flex flex-col gap-2">
                  {FOOTER_PACKAGES_COL_2.map((item) => (
                    <a
                      key={item.href}
                      href={item.href}
                      onClick={(e) => handleLink(e, item.href)}
                      className="text-[15px] sm:text-[16px] font-normal leading-[1.3] py-0.5 text-[#9a9a9a] hover:text-white transition-colors duration-200"
                    >
                      {item.label}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right Contact Column */}
          <div className="w-full lg:w-[28%] xl:w-[25%] flex flex-col gap-4">
            <div className="text-[16px] font-bold leading-[1.2] text-white">
              Kontak
            </div>
            <div className="flex flex-col gap-6 w-full">
              <div className="flex flex-col gap-4">
                <a
                  href={`tel:${CONTACT_INFO.phone.replace(/\s+/g, '')}`}
                  className="flex items-start gap-4 hover:text-white transition-colors"
                >
                  <img
                    src={SITE_ASSETS.phoneIconWhite}
                    alt=""
                    aria-hidden="true"
                    referrerPolicy="no-referrer"
                    className="w-4 h-4 mt-0.5 shrink-0 object-contain"
                  />
                  <span className="text-[15px] sm:text-[16px] font-normal leading-[1.25] text-[#9a9a9a]">
                    {CONTACT_INFO.phone}
                  </span>
                </a>
                <div className="flex items-start gap-4">
                  <img
                    src={SITE_ASSETS.locationIconWhite}
                    alt=""
                    aria-hidden="true"
                    referrerPolicy="no-referrer"
                    className="w-4 h-4 mt-0.5 shrink-0 object-contain"
                  />
                  <span className="text-[15px] sm:text-[16px] font-normal leading-[1.35] text-[#9a9a9a]">
                    {CONTACT_INFO.addressFooter}
                  </span>
                </div>
              </div>

              <div className="w-full border-t border-[#808080] pt-5">
                <div className="text-[15px] sm:text-[16px] font-normal leading-[1.2] text-[#9a9a9a]">
                  {CONTACT_INFO.copyright}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
