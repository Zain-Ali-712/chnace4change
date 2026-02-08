import Image from 'next/image';

const stories = [
    {
        id: 1,
        title: "Naomi & Her Daughter",
        subtitle: "The Long Journey Home",
        content: "A massive THANK YOU to Naomi and her daughter for making the long journey from Auckland to Wellington - true rescue heroes! We’re also incredibly thankful for the support from Sweet Noah, who helped make this transfer possible. And to our amazing community - the foster applications poured in.",
        images: ['/Foster-story1-1.jpg', '/Foster-story1-2.jpg', '/Foster-story1-3.jpg'],
        type: 'gallery'
    },
    {
        id: 2,
        title: "The Pet Food Pantry",
        subtitle: "A Village of Support",
        content: "A massive THANK YOU to The Pet Food Pantry for organising a temporary foster placement with Tokoroa Animal Rescue. We’re so grateful for all the love, care and training you provided him. And to our incredible volunteer Kay, who transported him all the way down the country - we truly appreciate your kindness and willingness to help.",
        images: ['/Foster-story2.jpg'],
        type: 'single'
    },
    {
        id: 3,
        title: "Frida's Journey",
        subtitle: "From Uncertain Future to Loving Home",
        content: "Frida’s story began with uncertainty when she was found heavily pregnant. Nick and Laura didn't hesitate to take her in, saving her from a shelter. She welcomed 12 puppies in their care! When pups outgrew their space, an incredible team effort transported the whole family from Auckland to Carterton. Frida was amazing throughout. A massive THANK YOU to everyone involved.",
        images: ['/Foster-story3-1.jpg', '/Foster-story3-2.jpg', '/Foster-story3-3.jpg'],
        type: 'gallery',
        tag: 'Thanks to deserving'
    }
];

export default function FosterStories() {
    return (
        <section className="relative py-16 lg:py-24 bg-white overflow-hidden">
            {/* Curved Top with Dog Icon */}
            <div className="absolute top-0 left-0 right-0 h-24 bg-gradient-to-r from-teal-700/30 via-teal-600/30 to-teal-700/30">
                <svg className="absolute bottom-0 w-full h-24" viewBox="0 0 1440 100" preserveAspectRatio="none">
                    <path d="M0,0 C480,100 960,100 1440,0 L1440,100 L0,100 Z" fill="white" />
                </svg>
                {/* Dog Icon1 on Left Side */}
                <div className="absolute top-[60%] right-8 lg:right-16 -translate-y-1/2 z-10">
                    <Image
                        src="/dog-icon2.png"
                        alt="Dogs Icon"
                        width={160}
                        height={160}
                        className="object-contain drop-shadow-lg"
                    />
                </div>
            </div>

            <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative pt-12">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <span className="text-teal-600 font-bold uppercase tracking-wider text-sm">Foster Success Stories</span>
                    <h2 className="text-3xl sm:text-4xl font-display font-bold text-slate-900 mt-3 mb-6">
                        Our Foster <span className="text-orange-500">Heroes</span>
                    </h2>
                    <p className="text-lg text-slate-600">
                        Celebrating the incredible people who open their hearts and homes to animals in need.
                    </p>
                </div>

                <div className="grid gap-12">
                    {stories.map((story, index) => (
                        <div key={story.id} className={`flex flex-col lg:flex-row gap-8 lg:gap-12 items-center ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>
                            {/* Images */}
                            <div className="w-full lg:w-5/12">
                                {story.type === 'gallery' ? (
                                    <div className="grid grid-cols-2 gap-3">
                                        <div className="col-span-2 relative h-48 sm:h-56 rounded-2xl overflow-hidden shadow-lg">
                                            <Image src={story.images[0]} alt={story.title} fill className="object-cover hover:scale-105 transition-transform duration-500" />
                                        </div>
                                        {story.images.slice(1).map((img, i) => (
                                            <div key={i} className="relative h-32 sm:h-40 rounded-xl overflow-hidden shadow-md">
                                                <Image src={img} alt={`${story.title} ${i + 2}`} fill className="object-cover hover:scale-105 transition-transform duration-500" />
                                            </div>
                                        ))}
                                    </div>
                                ) : (
                                    <div className="relative h-64 sm:h-80 rounded-3xl overflow-hidden shadow-xl max-w-sm mx-auto">
                                        <Image src={story.images[0]} alt={story.title} fill className="object-cover hover:scale-105 transition-transform duration-500" />
                                    </div>
                                )}
                            </div>

                            {/* Content */}
                            <div className="w-full lg:w-1/2 space-y-6">
                                {story.tag && (
                                    <span className="inline-block px-3 py-1 bg-orange-100 text-orange-700 rounded-full text-xs font-bold uppercase tracking-wide">
                                        {story.tag}
                                    </span>
                                )}
                                <div>
                                    <h3 className="text-2xl sm:text-3xl font-display font-bold text-slate-900 mb-2">{story.title}</h3>
                                    <p className="text-teal-600 font-medium text-lg">{story.subtitle}</p>
                                </div>
                                <p className="text-slate-600 leading-relaxed text-lg">
                                    {story.content}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
