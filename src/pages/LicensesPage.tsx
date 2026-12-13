import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';

interface LicensesPageProps {
  currentPath: string;
  onNavigate: (href: string) => void;
}

export function LicensesPage({ currentPath, onNavigate }: LicensesPageProps) {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar variant="light" currentPath={currentPath} onNavigate={onNavigate} />

      <main className="flex-1 py-10 sm:py-16 lg:py-[80px] w-full">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-12 lg:px-[100px]">
          <div className="flex flex-col gap-12 sm:gap-20 lg:gap-[100px]">
            <div className="flex flex-col gap-4 sm:gap-5 items-start">
              <h1 className="text-black text-[36px] sm:text-[64px] lg:text-[80px] font-normal leading-none">
                Lisensi
              </h1>
              <p className="text-[15px] sm:text-[16px] leading-[1.45] sm:leading-[1.4] text-[#333333] max-w-2xl">
                Seluruh aset grafis dalam situs ini memiliki lisensi untuk
                penggunaan pribadi maupun komersial. Apabila Anda ingin
                menggunakan aset tertentu, silakan periksa informasi lisensi di
                bawah ini.
              </p>
            </div>

            <div className="flex flex-col gap-12 sm:gap-16 lg:gap-20">
              <div className="flex flex-col gap-5 sm:gap-7">
                <div className="border-b border-black pb-1">
                  <h2 className="text-[#222222] text-[28px] sm:text-[50px] tracking-[-1px] sm:tracking-[-2px] leading-[1.3] font-normal">
                    Tipografi
                  </h2>
                </div>
                <div className="flex flex-col gap-7 sm:gap-10">
                  <div className="flex flex-col gap-2 sm:gap-4">
                    <div className="text-[#222222] text-[20px] sm:text-[30px] font-semibold tracking-[-0.5px] sm:tracking-[-1px] leading-[1.15]">
                      DM Sans (Google Font)
                    </div>
                    <div className="text-[15px] sm:text-[16px] text-[#808080] break-all">
                      https://fonts.google.com/specimen/DM+Sans
                    </div>
                  </div>
                  <div className="flex flex-col gap-2 sm:gap-4">
                    <div className="text-[#222222] text-[20px] sm:text-[30px] font-semibold tracking-[-0.5px] sm:tracking-[-1px] leading-[1.15]">
                      Playfair Display (Google Font)
                    </div>
                    <div className="text-[15px] sm:text-[16px] text-[#808080] break-all">
                      https://fonts.google.com/specimen/Playfair+Display
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-5 sm:gap-7">
                <div className="border-b border-black pb-1">
                  <h2 className="text-[#222222] text-[28px] sm:text-[50px] tracking-[-1px] sm:tracking-[-2px] leading-[1.3] font-normal">
                    Gambar
                  </h2>
                </div>
                <div className="flex flex-col gap-2 sm:gap-3">
                  <div className="text-[#222222] text-[20px] sm:text-[30px] font-semibold tracking-[-0.5px] sm:tracking-[-1px] leading-[1.15]">
                    Freepik
                  </div>
                  <div className="text-[15px] sm:text-[16px] text-[#808080]">
                    www.freepik.com
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-5 sm:gap-7">
                <div className="border-b border-black pb-1">
                  <h2 className="text-[#222222] text-[28px] sm:text-[50px] tracking-[-1px] sm:tracking-[-2px] leading-[1.3] font-normal">
                    Video
                  </h2>
                </div>
                <div className="flex flex-col gap-2 sm:gap-3">
                  <div className="text-[#222222] text-[20px] sm:text-[30px] font-semibold tracking-[-0.5px] sm:tracking-[-1px] leading-[1.15]">
                    Pexels
                  </div>
                  <div className="text-[15px] sm:text-[16px] text-[#808080]">
                    www.pexels.com
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-5 sm:gap-7">
                <div className="border-b border-black pb-1">
                  <h2 className="text-[#222222] text-[28px] sm:text-[50px] tracking-[-1px] sm:tracking-[-2px] leading-[1.3] font-normal">
                    Ikon
                  </h2>
                </div>
                <div className="flex flex-col gap-2 sm:gap-3">
                  <div className="text-[#222222] text-[20px] sm:text-[30px] font-semibold tracking-[-0.5px] sm:tracking-[-1px] leading-[1.15]">
                    Flaticon
                  </div>
                  <div className="text-[15px] sm:text-[16px] text-[#808080]">
                    www.flaticon.com
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer onNavigate={onNavigate} />
    </div>
  );
}
