import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Plus } from 'lucide-react';
import DeliveryCheck from '../components/ui/DeliveryCheck';
import { useRoom } from '../hooks/useRoom';
import { useTitle } from '../hooks/useTitle';
import useSettingsStore from '../store/settingsStore';
import { contact, isOpen } from '../utils/contact';

const topics = [
  {
    id: 'delivery',
    title: 'Delivery',
    questions: [
      ['How long does it take?', 'One working day in and around Bengaluru, two to four in most of India, and about a week to the North East, Jammu and Kashmir, Ladakh, Himachal Pradesh and the islands. Put in your PIN code above for the day.'],
      ['What does it cost?', 'Nothing. Delivery is in the price of everything, to every PIN code.'],
      ['When does my order leave?', 'The same day if you order before 2 pm. We do not send parcels on Sundays.']
    ]
  },
  {
    id: 'returns',
    title: 'Returns',
    questions: [
      ['Can I change my mind?', 'Yes, for ten days after it arrives and for any reason. We send a courier to collect it, and we pay for that.'],
      ['When do I get my money back?', 'Within three working days of the parcel reaching us, the same way you paid. Cash orders are paid back by UPI.'],
      ['It arrived broken', 'Send us a photo the same day if you can. We send a new one straight away and collect the broken one later.']
    ]
  },
  {
    id: 'paying',
    title: 'Paying',
    questions: [
      ['How can I pay?', 'By UPI, by credit or debit card, or in cash when it arrives.'],
      ['Is GST included?', 'Yes. Every price has 18% GST in it, and your bill shows how much.'],
      ['Can I get a business invoice?', 'Yes. Write to us with your GSTIN and order number, and we send a tax invoice.']
    ]
  },
  {
    id: 'repairs',
    title: 'Repairs',
    questions: [
      ['How long is the warranty?', 'Two years on everything we sell. It covers faults, not drops and spills, but ask anyway. Those are often cheap to fix.'],
      ['Can you fix something I bought elsewhere?', 'If we can get the part, yes. Bring it to the counter or write to us first.'],
      ['How long does a repair take?', 'A battery takes an hour while you wait. Most other things are ready within five days.']
    ]
  },
  {
    id: 'account',
    title: 'Your account',
    questions: [
      ['Do I need an account?', 'No. With one, your bag follows you to every device, and you can review, post and comment.'],
      ['I forgot my password', <>Choose a new one from the <Link to="/forgot-password" className="font-semibold underline underline-offset-4">password page</Link>. The link we email works once.</>]
    ]
  }
];

const Help = () => {
  const accent = useSettingsStore((state) => state.settings.accent);
  const { hash, key } = useLocation();

  useTitle('Help');
  useRoom(accent);

  // Links such as /help#returns land on their topic.
  useEffect(() => {
    if (!hash) return undefined;
    const frame = requestAnimationFrame(() => document.getElementById(hash.slice(1))?.scrollIntoView());
    return () => cancelAnimationFrame(frame);
  }, [hash, key]);

  return (
    <>
      <div className="shell pb-14 pt-4 sm:pb-20">
        <h1 className="display text-[clamp(3rem,11vw,10rem)]">How can we help?</h1>
        <nav aria-label="Topics" className="mt-8 flex flex-wrap gap-2">
          {[...topics, { id: 'contact', title: 'Contact' }].map(({ id, title }) => (
            <Link key={id} to={`#${id}`} className="flex min-h-[2.75rem] items-center rounded-full bg-ink px-5 font-semibold text-room transition active:scale-95">{title}</Link>
          ))}
        </nav>
        <DeliveryCheck className="mt-8" />
      </div>

      <div className="sheet relative z-10 -mb-28 rounded-t-[2.5rem] pb-40 pt-14 sm:-mb-36 sm:pb-52 sm:pt-20">
        <div className="shell space-y-16 sm:space-y-24">
          {topics.map(({ id, title, questions }) => (
            <section key={id} id={id} className="grid gap-x-16 gap-y-6 lg:grid-cols-[1fr_1.6fr]">
              <h2 className="display text-[clamp(2.25rem,5vw,4.5rem)]">{title}</h2>
              <div>
                {questions.map(([question, answer]) => (
                  <details key={question} className="group border-t border-line last:border-b">
                    <summary className="flex min-h-[4rem] cursor-pointer list-none items-center justify-between gap-4 py-4 [&::-webkit-details-marker]:hidden">
                      <span className="title text-xl sm:text-2xl">{question}</span>
                      <Plus className="h-6 w-6 flex-shrink-0 transition-transform duration-300 ease-spring group-open:rotate-45" aria-hidden="true" />
                    </summary>
                    <p className="max-w-[40rem] animate-rise pb-6 text-lg leading-relaxed text-mute">{answer}</p>
                  </details>
                ))}
              </div>
            </section>
          ))}

          <section id="contact" className="rounded-[2rem] bg-wash p-6 sm:p-12">
            <h2 className="display text-[clamp(2.25rem,6vw,5.5rem)]">Still stuck? Talk to Sana</h2>
            <dl className="mt-8 grid gap-6 text-lg sm:grid-cols-3">
              <div><dt className="text-mute">Write</dt><dd className="font-semibold">{contact.email}</dd></div>
              <div><dt className="text-mute">Call</dt><dd className="font-semibold">{contact.phone}</dd></div>
              <div>
                <dt className="text-mute">Visit, {isOpen() ? 'open now' : 'closed right now'}</dt>
                <dd className="font-semibold">{contact.address.join(', ')}<span className="block font-normal text-mute">{contact.hours}</span></dd>
              </div>
            </dl>
          </section>
        </div>
      </div>
    </>
  );
};

export default Help;
