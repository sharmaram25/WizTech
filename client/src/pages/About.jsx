import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Clock, Mail, MapPin, Phone } from 'lucide-react';
import Avatar from '../components/ui/Avatar';
import Button from '../components/ui/Button';
import Photo from '../components/ui/Photo';
import { SectionHead } from '../components/ui/Row';
import { useLoad } from '../hooks/useLoad';
import { useRoom } from '../hooks/useRoom';
import { useTitle } from '../hooks/useTitle';
import { useStoreName } from '../store/settingsStore';
import { roomStyle } from '../utils/colour';
import { contact, isOpen } from '../utils/contact';
import { STAGE_SIZES } from '../utils/photo';
import { shopRequest } from '../utils/requests';

const photo = (id) => `https://images.unsplash.com/photo-${id}?w=1200&q=75&auto=format&fit=crop`;

const hero = { image: photo('1563770660941-20978e870e26'), tone: '#030203' };

// Each part of the story paints the room in the colour of its photo while it is on screen.
const chapters = [
  {
    year: '2016',
    title: 'A repair counter on SP Road',
    text: 'Sana mended phones from a counter two metres wide. The same faults came back every week, and most of them were decided at the factory: glued batteries, and buttons nobody sold spares for.',
    image: photo('1581092918056-0c4c3acd3789'),
    tone: '#1e272f'
  },
  {
    year: '2019',
    title: 'A short list of good things',
    text: 'People stopped asking Sana what to fix and started asking what to buy. Rohan wrote the answers down, lived with each one for a month, and crossed most of them out. What was left became a shelf.',
    image: photo('1555664424-778a1e5e1b48'),
    tone: '#d0c6bf'
  },
  {
    year: '2022',
    title: 'Parcels to every state',
    text: 'We put the shelf online and bought a packing table. The parcels are small, the cardboard is recycled, and the radio is always on.',
    image: photo('1452860606245-08befc0ff44b'),
    tone: '#427979'
  },
  {
    year: 'Today',
    title: 'Everyone gets a say',
    text: 'Maya looks after the community, where people show what they made and tell us what broke. A new thing has to survive them before it reaches the shelf.',
    image: photo('1498049794561-7780e7231661'),
    tone: '#d8d8da'
  }
];

const people = [
  { name: 'Sana Qureshi', role: 'Customer care and repairs', quote: 'If I cannot open it, you do not really own it.', tone: '#ffc83d' },
  { name: 'Rohan Mehta', role: 'Head of product', quote: 'If it is on the shelf, I have lived with it first.', tone: '#9db8ff' },
  { name: 'Maya Iyer', role: 'Community and journal', quote: 'One honest photo beats ten perfect ones.', tone: '#ff9a8b' }
];

const promises = [
  { title: 'The price is the price', text: 'GST and delivery are in it. Nothing is added at the end.', to: '/help#paying' },
  { title: 'Ten days to change your mind', text: 'Send it back for any reason. We pay for the courier.', to: '/help#returns' },
  { title: 'We fix what we sell', text: 'Two years of repairs, and we keep the parts for five.', to: '/help#repairs' }
];

const Chapter = ({ year, title, text, image }, index) => (
  <div className="shell grid items-center gap-x-16 gap-y-8 py-14 lg:min-h-[92svh] lg:grid-cols-2 lg:py-20">
    <Photo src={image} sizes="(min-width: 1024px) 50vw, 100vw" className={`aspect-[4/3.6] w-full rounded-[2rem] lg:aspect-auto lg:h-[76svh] ${index % 2 ? 'lg:order-2' : ''}`} />
    <div>
      <p className="title text-2xl sm:text-3xl">{year}</p>
      <h2 className="display mt-3 text-[clamp(2.5rem,6.2vw,6.25rem)]">{title}</h2>
      <p className="mt-6 max-w-[34rem] text-lg leading-relaxed sm:text-xl sm:leading-relaxed">{text}</p>
    </div>
  </div>
);

const Contact = ({ icon: Icon, children }) => (
  <li className="flex gap-4 border-t border-line py-4 text-lg">
    <Icon className="mt-1 h-5 w-5 flex-shrink-0" aria-hidden="true" />
    <span>{children}</span>
  </li>
);

const About = () => {
  const storeName = useStoreName();
  const { data: shop } = useLoad(...shopRequest(new URLSearchParams()));
  const [tone, setTone] = useState(hero.tone);
  const story = useRef(null);

  useTitle('About');
  useRoom(tone);

  // Whatever crosses the middle of the screen sets the colour.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries.findLast(({ isIntersecting }) => isIntersecting);
        if (entry) setTone(entry.target.dataset.tone);
      },
      { rootMargin: '-50% 0px -50% 0px' }
    );
    for (const part of story.current.children) observer.observe(part);
    return () => observer.disconnect();
  }, []);

  const numbers = [
    { value: '1 in 10', label: 'of the things we try reach the shelf' },
    { value: shop?.total ?? '…', label: 'things on the shelf today' },
    { value: '7 in 10', label: 'phones we repair only need a new battery' }
  ];

  return (
    <>
      <div ref={story}>
        <section data-tone={hero.tone} className="relative -mt-16 flex min-h-[min(100svh,52rem)] flex-col justify-end overflow-clip sm:-mt-20 lg:min-h-[min(100svh,60rem)]">
          <div className="absolute inset-x-0 top-0 h-[64%] lg:left-auto lg:h-full lg:w-[66%]" aria-hidden="true">
            <Photo src={hero.image} sizes={STAGE_SIZES} priority className="stage-photo h-full w-full" />
          </div>
          <div className="shell relative z-10 pb-[calc(var(--dock-space)+1rem)]">
            <h1 className="display max-w-[9ch] animate-open text-[clamp(3.4rem,10.5vw,10rem)]">We only sell what we can fix</h1>
            <p className="mt-6 max-w-[32rem] animate-rise text-lg leading-relaxed sm:text-xl">
              {storeName} is a small shop in Bengaluru for phones, computers, sound, cameras and the smart home. We live with everything first, take it apart, and keep the parts.
            </p>
            <div className="mt-7 flex animate-rise flex-wrap gap-2 [animation-delay:80ms]">
              <Button to="/shop">See what made it</Button>
              <Button to="/blog/how-we-choose" variant="quiet">How we choose</Button>
            </div>
          </div>
        </section>
        {chapters.map((chapter, index) => <section key={chapter.year} data-tone={chapter.tone}>{Chapter(chapter, index)}</section>)}
      </div>

      <div className="sheet relative z-10 -mb-28 rounded-t-[2.5rem] pb-40 pt-14 sm:-mb-36 sm:pb-52 sm:pt-20">
        <div className="shell space-y-20 sm:space-y-28">
          <dl className="grid gap-x-8 gap-y-10 sm:grid-cols-3">
            {numbers.map(({ value, label }) => (
              <div key={label} className="flex flex-col-reverse justify-end border-t-[3px] border-ink pt-4">
                <dt className="mt-2 max-w-[16rem] text-lg text-mute">{label}</dt>
                <dd className="display text-[clamp(3.25rem,6.5vw,6.5rem)]">{value}</dd>
              </div>
            ))}
          </dl>

          <section>
            <SectionHead title="Who you will talk to" to="/careers" link="Work with us" />
            <ul className="grid gap-2 md:grid-cols-3">
              {people.map(({ name, role, quote, tone: colour }) => (
                <li key={name} style={roomStyle(colour)} className="flex min-h-[20rem] flex-col justify-between gap-10 rounded-tile bg-room p-6 text-ink sm:p-8">
                  <p className="title text-3xl leading-[1.1] sm:text-4xl">“{quote}”</p>
                  <p className="flex items-center gap-3 leading-tight">
                    <Avatar name={name} className="h-12 w-12 text-base ring-2 ring-ink" />
                    <span><span className="block font-semibold">{name}</span><span className="text-sm">{role}</span></span>
                  </p>
                </li>
              ))}
            </ul>
          </section>

          <section>
            <SectionHead title="Hold us to it" />
            <ul>
              {promises.map(({ title, text, to }) => (
                <li key={to} className="border-t-[3px] border-ink last:border-b-[3px]">
                  <Link to={to} className="group grid items-center gap-x-12 gap-y-2 py-6 sm:grid-cols-[1.3fr_1fr_auto] sm:py-8">
                    <span className="stretch title text-3xl sm:text-5xl">{title}</span>
                    <span className="text-lg text-mute">{text}</span>
                    <ArrowRight className="hidden h-8 w-8 transition-transform duration-300 ease-spring group-hover:translate-x-1 sm:block" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          <section id="visit" className="grid items-stretch gap-2 lg:grid-cols-2">
            <Photo src={photo('1472851294608-062f824d29cc')} sizes="(min-width: 1024px) 50vw, 100vw" className="min-h-[18rem] w-full rounded-tile lg:h-full" />
            <div className="rounded-tile bg-wash p-6 sm:p-10">
              <h2 className="display text-[clamp(2.25rem,5vw,4.5rem)]">Come and say hello</h2>
              <p className="mt-4 flex items-center gap-2 font-semibold">
                <span aria-hidden="true" className={`h-3 w-3 rounded-full ${isOpen() ? 'bg-[#1a9d5c]' : 'bg-danger'}`} />
                {isOpen() ? 'Open now' : 'Closed right now'}
              </p>
              <ul className="mt-6">
                <Contact icon={MapPin}>{contact.address.join(', ')}</Contact>
                <Contact icon={Clock}>{contact.hours}</Contact>
                <Contact icon={Phone}>{contact.phone}</Contact>
                <Contact icon={Mail}>{contact.email}</Contact>
              </ul>
            </div>
          </section>
        </div>
      </div>
    </>
  );
};

export default About;
