

export default function VideoSection() {

return (

<section className="section-y px-6 bg-white">
  <div className="max-w-5xl mx-auto px-4 text-center">

    <h2 className="title-section font-extrabold text-brand-violet mb-6">
      Découvrez une de nos réalisations en vidéo
    </h2>

    <div className="relative w-full h-[250px] md:h-[500px]">
      <iframe
        className="w-full h-full rounded-xl"
        src="https://www.youtube-nocookie.com/embed/U_Fz2cmtqLQ"
        title="Une de nos réalisations en vidéo"
        loading="lazy"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowFullScreen
      />
    </div>
  </div>
</section>
  );
}