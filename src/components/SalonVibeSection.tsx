export default function SalonVibeSection() {
  return (
    <section className="py-16 relative">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1560066984-138dadb4c035?w=1920&h=1080&fit=crop)'
        }}
      >
        <div className="absolute inset-0 bg-[#F5F1EC]/90"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl mx-auto">
          <div className="space-y-4 md:space-y-6 animate-fade-in-scroll">
            <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-[#2C2C2C]">
              SO... WHAT'S THE VIBE AT THE SALON?
            </h2>

            <div className="space-y-3 md:space-y-4 text-sm sm:text-base text-[#2C2C2C]/80 leading-relaxed">
              <p>
                It starts the moment you push open the door. You're greeted with a warm smile. The smell of coconut oil and freshly done hair fills the room.
              </p>

              <p>
                You talk, we listen, because every detail matters.
              </p>

              <p>
                You sink into the chair as Afro songs play softly in the background. You feel the gentle comb as skilled hands work through your hair, firm enough that your braids will last, gentle enough that your head can rest comfortably on your pillow.
              </p>

              <p>
                A few hours later, you look in the mirror. Your braids fall perfectly on your shoulders. Your smile says it all: "Wow... This is exactly what I wanted."
              </p>

              <p className="text-base sm:text-lg font-semibold text-[#C89B8A]">
                That's the vibe.
              </p>

              <p className="text-sm sm:text-base md:text-lg font-bold text-[#2C2C2C] bg-[#E8C4B8]/50 px-3 sm:px-4 py-2 sm:py-3 rounded-lg inline-block">
                (We speak Portuguese and English)
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
