interface PageHeaderBannerProps {
  regularText: string;
  serifText: string;
  backgroundImage: string;
  imageAlt?: string;
}

export function PageHeaderBanner({
  regularText,
  serifText,
  backgroundImage,
  imageAlt = 'Latar belakang tajuk halaman',
}: PageHeaderBannerProps) {
  return (
    <section className="relative w-full h-[200px] sm:h-[300px] lg:h-[355px] overflow-hidden flex items-center justify-center">
      <img
        data-gsap="parallax"
        src={backgroundImage}
        alt={imageAlt}
        referrerPolicy="no-referrer"
        className="absolute inset-0 w-full h-full object-cover object-center will-change-transform"
      />
      <div className="absolute inset-0 bg-black/25" aria-hidden="true" />
      <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-12 lg:px-[100px] w-full flex items-center justify-center">
        <h1
          data-gsap="hero-line"
          className="flex flex-wrap items-baseline justify-center gap-x-2.5 sm:gap-x-5 text-white text-[36px] sm:text-[60px] lg:text-[80px] leading-none font-normal text-center"
        >
          <span>{regularText}</span>
          <em className="font-serif italic font-normal leading-[0.85]">
            {serifText}
          </em>
        </h1>
      </div>
    </section>
  );
}
