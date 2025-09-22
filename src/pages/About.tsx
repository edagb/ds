import Layout from "@/components/Layout";

const About = () => {
  return (
    <Layout>
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-6">
              About the Artists
            </h1>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Discover the journey of Davit & Syuzanna - preserving the beauty and legacy of classical art.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-stretch">
            {/* Davit Davtyan */}
            <div className="flex h-full">
              <div className="bg-card rounded-lg p-8 shadow-soft h-full w-full flex flex-col">
                <h2 className="font-display text-3xl font-semibold text-foreground mb-6">
                  Davit Davtyan
                </h2>
                <div className="space-y-4 text-muted-foreground leading-relaxed">
                  <p>
                    I was born in 1985 in Yerevan, Armenia. In 2008, I graduated from the Yerevan Fine Arts Academy and devoted myself to the rich traditions of classical realism. During and after my studies, I immersed myself in the techniques of the old masters, refining my craft to perfection.
                  </p>
                  <p>
                    In 2012, I established my own studio, where I brought my passion for art fully to life. My primary focus is still life, where I strive to combine timeless beauty with meticulous craftsmanship. Through my paintings, I aim to inspire and captivate, preserving the enduring legacy of classical art.
                  </p>
                  <p>
                    Today, I live in Buenos Aires with my wife and our two sons.
                  </p>
                </div>
                <div className="mt-6">
                  <h3 className="text-xl font-semibold text-foreground mb-3">Exhibitions</h3>
                  <ul className="list-disc pl-6 space-y-1 text-muted-foreground">
                    <li>2024 “Arts center Moscow”, Moscow</li>
                    <li>2024 “Tapan” museum, Moscow</li>
                    <li>2019 ARTLIFE Academy Fest, art fair Moscow</li>
                    <li>2019 “Wang fine arts collection” contemporary art, Beijing</li>
                    <li>2019 “Gala art gallery” group show, Yerevan</li>
                    <li>2018 ARTLIFE Academy, Moscow</li>
                    <li>2015 “Pierre-Auguste Renoir" Gallery group show, Sochi, Russia</li>
                    <li>2014 National Gallery of Armenia “Still life” group show, Yerevan</li>
                    <li>2014 “Portrait” Republican Exhibition, Artist’s Union of Armenia, Yerevan</li>
                    <li>2013 “Park west gallery” Detroit MI, USA</li>
                    <li>2012 “Still life” Republican Exhibition, Artist’s Union of Armenia, Yerevan</li>
                    <li>2011 Center for Contemporary Experimental Art, Yerevan, Armenia</li>
                    <li>2009 Center for Contemporary Experimental Art, Yerevan</li>
                    <li>2009 “Hans Boon” collection, Amsterdam</li>
                    <li>2008 – “Portrait” group show, Artist’s Union of Armenia, Yerevan</li>
                    <li>2007 – “Autumn” group show, Artist’s Union of Armenia, Yerevan</li>
                    <li>2005 Republican exhibition, Artist’s Union of Armenia, Yerevan</li>
                    <li>2004 “Charles Aznavour” Republican Exhibition, Moscow Cinema, Yerevan</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Syuzanna Tarverdyan */}
            <div className="flex h-full">
              <div className="bg-card rounded-lg p-8 shadow-soft h-full w-full flex flex-col">
                <h2 className="font-display text-3xl font-semibold text-foreground mb-6">
                  Syuzanna Tarverdyan
                </h2>
                <div className="space-y-4 text-muted-foreground leading-relaxed">
                  <p>
                    I am Syuzanna Tarverdyan, a professional painter born in 1980 in Armenia. I graduated from the P. Terlemezyan State College of Fine Arts in 2002 and later earned my degree from the Yerevan State Academy of Fine Arts in 2008. I am a member of the Artists’ Union of Armenia and have exhibited my works in various countries, including Armenia, Canada, France, Russia, Italy, and Georgia.
                  </p>
                </div>
                <div className="mt-6">
                  <h3 className="text-xl font-semibold text-foreground mb-3">Solo Exhibitions</h3>
                  <ul className="list-disc pl-6 space-y-1 text-muted-foreground">
                    <li>2011 Center for Contemporary Experimental Art, Yerevan, Armenia</li>
                    <li>2003 Araratian Patriarchal Diocese of the Armenian Apostolic Church, Yerevan, Armenia</li>
                  </ul>
                </div>
                <div className="mt-6">
                  <h3 className="text-xl font-semibold text-foreground mb-3">Exhibitions</h3>
                  <ul className="list-disc pl-6 space-y-1 text-muted-foreground">
                    <li>2025 “Tapan” museum, Moscow</li>
                    <li>2022 Pan-Armenian Exhibition, Artists’ Union of Armenia</li>
                    <li>2019 Artists’ Union of Armenia, 2nd Prize</li>
                    <li>2019 “Gala art gallery” group show, Yerevan</li>
                    <li>2019 “Wang fine arts collection” contemporary art, Beijing</li>
                    <li>2015 “Pierre-Auguste Renoir" Gallery group show, Sochi, Russia</li>
                    <li>2014 "Machanents House" Exhibition, Etchmiadzin, Armenia</li>
                    <li>2014 – Still Life Exhibition "Renoir Gallery," Sochi, Russia</li>
                    <li>2013 “Park west gallery” Detroit MI, USA</li>
                    <li>2011 "Renoir Gallery," Sochi, Russia</li>
                    <li>2009 “Hans Boon” collection, Amsterdam</li>
                    <li>2011 Internationale d’art miniature, Quebec, Canada</li>
                    <li>2011 National Exhibition, Yerevan, Armenia</li>
                    <li>2010 Regional Festival, Gyumri, Armenia, 1st Prize</li>
                    <li>2007 Women's Day Exhibition, Yerevan, Armenia</li>
                    <li>2006 Pan-Armenian Exhibition, Yerevan, Armenia</li>
                    <li>2003 National Women's Exhibition, Artists' Union of Armenia, 1st Prize</li>
                    <li>2001 "Colors of Jazz" competition-exhibition, U.S. Embassy, Yerevan, 2nd Prize</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default About;