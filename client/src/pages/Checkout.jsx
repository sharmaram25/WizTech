import { useMemo, useState } from 'react';
import { Banknote, CreditCard, Smartphone } from 'lucide-react';
import BagLines from '../components/ui/BagLines';
import Button from '../components/ui/Button';
import Field from '../components/ui/Field';
import Notice from '../components/ui/Notice';
import { useRoom } from '../hooks/useRoom';
import { useTitle } from '../hooks/useTitle';
import useAuthStore from '../store/authStore';
import useCartStore, { countItems, sumPrices } from '../store/cartStore';
import usePinStore from '../store/pinStore';
import { useFormatPrice } from '../store/settingsStore';
import { GST_LABEL, STATES, arrivalAt, arrivalDay, gstIn, mobileNumber, stateOf } from '../utils/india';

const payments = [
  { id: 'UPI', label: 'UPI', note: 'Any UPI app', Icon: Smartphone },
  { id: 'card', label: 'Card', note: 'Credit or debit', Icon: CreditCard },
  { id: 'cash on delivery', label: 'Cash', note: 'Pay on delivery', Icon: Banknote }
];

// What has been typed so far is kept in this tab until the order is placed, so a wrong turn
// or a refresh does not mean typing it all again.
const DRAFT = 'checkout';
const readDraft = () => JSON.parse(sessionStorage.getItem(DRAFT)) ?? {};
const keepDraft = (event) => sessionStorage.setItem(DRAFT, JSON.stringify(Object.fromEntries(new FormData(event.currentTarget))));

// Orders are saved and paid for in the next phase. Until then this shows the steps and
// says clearly that nothing has been bought.
const Checkout = () => {
  const { lines, clear } = useCartStore();
  const user = useAuthStore((state) => state.user);
  const formatPrice = useFormatPrice();
  const [placed, setPlaced] = useState(null);
  const total = sumPrices(lines);
  const draft = useMemo(readDraft, [user?.id]);
  const { pin, setPin } = usePinStore();
  const arrives = arrivalAt(pin);

  // The PIN code says which state it is, so nobody has to scroll through 36 of them.
  const handlePin = ({ target }) => {
    if (!arrivalAt(target.value)) return;
    setPin(target.value);
    const state = target.form.elements.state;
    if (stateOf(target.value)) state.value = stateOf(target.value);
  };

  useRoom(placed?.tone);
  useTitle('Checkout');

  const handleSubmit = (event) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setPlaced({ name: form.get('name').trim().split(' ')[0], payment: form.get('payment'), total, items: countItems(lines), tone: lines[0].tone });
    clear();
    sessionStorage.removeItem(DRAFT);
    window.scrollTo(0, 0);
  };

  if (placed) {
    return (
      <div className="shell flex min-h-[70vh] flex-col justify-center py-10">
        <h1 className="display animate-open text-[clamp(3rem,11vw,10rem)]">Thank you, {placed.name}</h1>
        <p className="mt-6 max-w-prose text-xl">
          This is where the order confirmation goes: {placed.items === 1 ? '1 item' : `${placed.items} items`}, {formatPrice(placed.total)} by {placed.payment}. Because this is a demo, nothing was charged and nothing will arrive.
        </p>
        <div className="mt-8"><Button to="/shop" size="lg">Keep looking around</Button></div>
      </div>
    );
  }

  if (lines.length === 0) {
    return (
      <div className="shell py-6">
        <Notice as="h1" title="Your bag is empty" action="Go to the shop" to="/shop">Add something you like and come back.</Notice>
      </div>
    );
  }

  return (
    <div className="shell py-4">
      <h1 className="display text-[clamp(3rem,11vw,9rem)]">Checkout</h1>
      <div className="mt-10 grid gap-x-16 gap-y-12 lg:grid-cols-[1.2fr_1fr] lg:items-start">
        <form id="checkout" key={user?.id} onSubmit={handleSubmit} onChange={keepDraft} className="order-2 space-y-12 lg:order-1">
          <fieldset className="grid gap-4 sm:grid-cols-2">
            <legend className="title mb-5 text-3xl">Who is it for?</legend>
            <Field label="Full name" name="name" autoComplete="name" required maxLength={100} defaultValue={draft.name || user?.name} className="sm:col-span-2" />
            <Field label="Email" name="email" type="email" autoComplete="email" required defaultValue={draft.email || user?.email} />
            <Field label="Mobile" name="phone" required defaultValue={draft.phone} {...mobileNumber} />
          </fieldset>
          <fieldset className="grid gap-4 sm:grid-cols-2">
            <legend className="title mb-5 text-3xl">Where should it go?</legend>
            <Field label="Flat, building and street" name="address" autoComplete="address-line1" required defaultValue={draft.address} className="sm:col-span-2" />
            <Field label="Area or landmark (optional)" name="landmark" autoComplete="address-line2" defaultValue={draft.landmark} className="sm:col-span-2" />
            <Field label="Town or city" name="city" autoComplete="address-level2" required defaultValue={draft.city} />
            <Field label="PIN code" name="pin" autoComplete="postal-code" inputMode="numeric" pattern="[1-9][0-9]{5}" maxLength={6} title="A 6-digit PIN code" required defaultValue={draft.pin || pin} onChange={handlePin} />
            <Field label="State" name="state" as="select" autoComplete="address-level1" required defaultValue={draft.state || stateOf(pin) || ''} className="sm:col-span-2">
              <option value="" disabled>Choose a state</option>
              {STATES.map((state) => <option key={state}>{state}</option>)}
            </Field>
          </fieldset>
          <fieldset>
            <legend className="title mb-5 text-3xl">How will you pay?</legend>
            <div className="grid gap-2 sm:grid-cols-3">
              {payments.map(({ id, label, note, Icon }, i) => (
                <label key={id} className="flex cursor-pointer items-center gap-4 rounded-tile bg-wash p-5 transition has-[:checked]:bg-ink has-[:checked]:text-room has-[:focus-visible]:outline has-[:focus-visible]:outline-[3px] has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-ink sm:flex-col sm:items-start">
                  <input type="radio" name="payment" value={id} defaultChecked={draft.payment ? draft.payment === id : i === 0} className="sr-only" />
                  <Icon className="h-8 w-8 flex-shrink-0" aria-hidden="true" />
                  <span>
                    <span className="title block text-xl">{label}</span>
                    <span className="text-sm">{note}</span>
                  </span>
                </label>
              ))}
            </div>
            <p className="mt-3 text-mute">This is an example store, so it never asks for payment details.</p>
          </fieldset>
          <Button type="submit" variant="accent" size="lg" className="w-full">Place demo order, {formatPrice(total)}</Button>
        </form>

        <section aria-label="Your bag" className="order-1 rounded-tile bg-wash p-5 sm:p-6 lg:sticky lg:top-6 lg:order-2">
          <BagLines />
          <dl className="mt-6 space-y-2 border-t border-line pt-5">
            <div className="flex justify-between"><dt>Delivery</dt><dd className="font-semibold">Free</dd></div>
            {arrives && <div className="flex justify-between gap-4"><dt>Arrives by</dt><dd className="text-right font-semibold">{arrivalDay(arrives)}</dd></div>}
            <div className="title flex justify-between text-3xl"><dt>Total</dt><dd>{formatPrice(total)}</dd></div>
          </dl>
          <p className="mt-2 text-sm text-mute">Includes {formatPrice(gstIn(total))} {GST_LABEL}.</p>
        </section>
      </div>
    </div>
  );
};

export default Checkout;
