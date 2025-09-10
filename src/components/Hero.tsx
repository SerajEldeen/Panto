function Hero() {
  return (
    <section
      className="relative h-screen w-full bg-cover bg-center"
      id="home"
      style={{ backgroundImage: "url('/images/background.png')" }}
    >
      <div className="absolute inset-0 dark:bg-black/20 bg-white/20 " />
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-4">
        <h1 className="text-4xl md:text-5xl lg:text-7xl dark:text-white text-black mb-6 lg:leading-snug max-w-2xl">
          Make Your Interior More Minimalistic & Modern
        </h1>
        <p className="text-lg md:text-2xl dark:text-white text-black mb-12 max-w-2xl">
          Turn your room with panto into a lot more minimalist and modern with
          ease and speed
        </p>
        <a
          href="#contact"
          className="mt-6 bg-amber-600 dark:bg-amber-500 dark:hover:bg-amber-400 px-6 py-3 rounded-lg dark:text-white text-black hover:bg-amber-700 transition"
        >
          Get Started
        </a>
      </div>
    </section>
  );
}

export default Hero;
