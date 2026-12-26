import { useTitle } from '../hooks/useTitle';
import { useStoreName } from '../store/settingsStore';

const Column = ({ title, items }) => (
  <section className="border-t-[3px] border-ink pt-5">
    <h2 className="title text-3xl sm:text-4xl">{title}</h2>
    <ul className="mt-5 space-y-3 text-lg">
      {items.map((item) => <li key={item}>{item}</li>)}
    </ul>
  </section>
);

const Declaration = () => {
  const storeName = useStoreName();

  useTitle('About this demo');

  return (
    <div className="shell pt-4">
      <h1 className="display max-w-[11ch] text-[clamp(3rem,11vw,10rem)]">This store is an example</h1>
      <p className="mb-14 mt-8 max-w-[40rem] text-xl leading-relaxed">
        {storeName} is fictional. It exists to show what an online store can look like and do, before anyone commits to building their own. It was made by Ram Sharma and is not connected to any other company.
      </p>
      <div className="grid gap-x-16 gap-y-12 md:grid-cols-2">
        <Column
          title="Really works"
          items={[
            'Accounts, sign-in and password reset',
            'Browsing, search, filters and sorting',
            'A bag that follows you between devices',
            'Reviews, community posts, likes and comments',
            'The journal, job listings and applications',
            'The staff area, where each person sees what their role allows',
            'Changing the name, logo, colour and currency of the whole store'
          ]}
        />
        <Column
          title="Just for show"
          items={[
            'The company, its team and its customers',
            'Every product, price, review and rating',
            'The sample posts, comments and stories',
            'The jobs. Nobody is hiring here',
            'Checkout. No money is taken and nothing is sent',
            'Part of the visitor figures in the staff area'
          ]}
        />
      </div>
      <p className="mt-14 max-w-[40rem] text-mute">Photos come from Unsplash. Any likeness to real products or people is a coincidence.</p>
    </div>
  );
};

export default Declaration;
