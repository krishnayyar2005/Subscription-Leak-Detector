import { useEffect, useState } from 'react';
import { useAuth } from '../../hooks/useAuth.js';
import { useCurrency } from '../../hooks/useCurrency.js';
import { createSubscription } from '../../services/subscriptionService.js';

const CATEGORIES = [
  'Music',
  'Video',
  'Gaming',
  'Cloud Storage',
  'Fitness',
  'News',
  'Productivity',
  'Food',
  'Other',
];

const CYCLES = ['Monthly', 'Yearly', 'Weekly'];

const PAYMENT_METHODS = [
  { value: 'cc', label: 'Credit Card' },
  { value: 'dc', label: 'Debit Card' },
  { value: 'upi', label: 'UPI' },
  { value: 'paypal', label: 'PayPal' },
  { value: 'net', label: 'Net Banking' },
];

// Add-subscription form card (copied 1:1 from old_frontend/subscription/subscription.html & subscription/js/script.js).
export default function AddSubscriptionForm({ onAdded }) {
  const { isAuthenticated } = useAuth();
  const { symbol, toBase } = useCurrency();

  const [name, setName] = useState('');
  const [category, setCategory] = useState('Music');
  const [cost, setCost] = useState('');
  const [cycle, setCycle] = useState('Monthly');
  const [date, setDate] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('cc');
  const [cardDigits, setCardDigits] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [formMessage, setFormMessage] = useState(null);

  const showCardDigits = paymentMethod === 'cc' || paymentMethod === 'dc';

  // Auto-dismiss success banners after 3000 ms (error banners stay until the next message/submit).
  useEffect(() => {
    if (!formMessage || formMessage.type !== 'success') return;
    const timer = setTimeout(() => setFormMessage(null), 3000);
    return () => clearTimeout(timer);
  }, [formMessage]);

  const handlePaymentMethodChange = (e) => {
    const nextMethod = e.target.value;
    setPaymentMethod(nextMethod);
    if (nextMethod !== 'cc' && nextMethod !== 'dc') {
      setCardDigits('');
    }
  };

  const resetForm = () => {
    setName('');
    setCategory('Music');
    setCost('');
    setCycle('Monthly');
    setDate('');
    setPaymentMethod('cc');
    setCardDigits('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!isAuthenticated) {
      setFormMessage({
        text: 'You must be logged in to add subscriptions.',
        type: 'error',
      });
      return;
    }

    const trimmedName = name.trim();
    const trimmedDigits = cardDigits.trim();
    // Convert entered amount from the active display currency back to USD for storage.
    const baseCost = toBase(parseFloat(cost));

    const payload = {
      name: trimmedName,
      category,
      cost: baseCost,
      cycle,
    };
    if (date) {
      payload.renewalDate = date;
    }
    if (paymentMethod) {
      payload.paymentMethod = paymentMethod;
    }
    if (showCardDigits && trimmedDigits) {
      payload.cardDigits = trimmedDigits;
    }

    setSubmitting(true);
    try {
      const res = await createSubscription(payload);
      if (res.ok) {
        setFormMessage({
          text: 'Subscription added successfully!',
          type: 'success',
        });
        resetForm();
        if (onAdded) {
          await onAdded();
        }
      } else {
        const errorMsg =
          res.data && res.data.errors && res.data.errors.length
            ? res.data.errors.join(' ')
            : res.data && res.data.message
              ? res.data.message
              : 'Failed to save subscription.';
        setFormMessage({ text: errorMsg, type: 'error' });
      }
    } catch (err) {
      console.error('Error saving subscription:', err);
      setFormMessage({ text: 'Failed to save subscription.', type: 'error' });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="h-full lg:col-span-5 bg-surface-container-lowest border-2 border-on-surface rounded-xl shadow-[4px_4px_0px_var(--shadow-color)] p-space-md flex flex-col gap-space-sm">
      <div className="flex items-center justify-between border-b-2 border-on-surface pb-space-xs">
        <div className="flex items-center gap-space-xs">
          <span className="material-symbols-outlined text-primary font-bold">add_card</span>
          <h2 className="font-headline-sm text-headline-sm text-on-surface tracking-tight">
            Add Subscription
          </h2>
        </div>
        <span className="font-label-sm text-label-sm px-2 py-0.5 bg-surface-container-high text-on-surface-variant border-2 border-on-surface rounded">
          NEW ENTRY
        </span>
      </div>

      {formMessage && (
        <div
          id="form-message"
          style={{
            marginBottom: '8px',
            fontSize: '14px',
            fontWeight: '500',
            padding: '10px 12px',
            borderRadius: 'var(--radius-default, 4px)',
            backgroundColor:
              formMessage.type === 'error'
                ? 'var(--error-container, #ffdad6)'
                : 'var(--primary-container, #cce8e4)',
            color:
              formMessage.type === 'error'
                ? 'var(--on-error-container, #410002)'
                : 'var(--on-primary-container, #051f1c)',
          }}
        >
          {formMessage.text}
        </div>
      )}

      <form className="flex flex-col gap-space-sm" id="subscription-form" onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-space-sm">
          <div className="flex flex-col gap-1">
            <label
              className="font-label-md text-label-md text-on-surface uppercase font-bold flex flex-wrap items-center justify-between gap-x-1"
              htmlFor="sub-name"
            >
              <span>Subscription Name</span>
              <span className="text-error text-body-sm font-normal">*required</span>
            </label>
            <div className="relative">
              <input
                className="form-input w-full bg-surface-container-lowest border-2 border-on-surface rounded-lg px-space-md py-2 font-body-md text-on-surface placeholder:text-outline focus:outline-none focus:border-primary focus:shadow-[3px_3px_0px_#4338ca] transition-all"
                id="sub-name"
                placeholder="e.g. Datadog, Linear, Figma"
                required
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
              <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-outline-variant pointer-events-none">
                tag
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-1">
            <label
              className="font-label-md text-label-md text-on-surface uppercase font-bold"
              htmlFor="sub-category"
            >
              Category
            </label>
            <div className="relative">
              <select
                className="form-select w-full appearance-none bg-surface-container-lowest border-2 border-on-surface rounded-lg px-space-md py-2 font-body-md text-on-surface focus:outline-none focus:border-primary focus:shadow-[3px_3px_0px_#4338ca] transition-all cursor-pointer"
                id="sub-category"
                required
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              >
                {CATEGORIES.map((cat) => (
                  <option key={cat}>{cat}</option>
                ))}
              </select>
              <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-on-surface pointer-events-none">
                unfold_more
              </span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-space-sm">
          <div className="flex flex-col gap-1">
            <label
              className="font-label-md text-label-md text-on-surface uppercase font-bold"
              htmlFor="sub-cost"
            >
              Cost
            </label>
            <div className="relative flex items-center">
              <span
                className="absolute left-3 font-tabular-stat text-title-md text-on-surface font-bold pointer-events-none"
                id="cost-currency-symbol"
              >
                {symbol}
              </span>
              <input
                className="form-input w-full pl-8 pr-3 py-2 bg-surface-container-lowest border-2 border-on-surface rounded-lg font-body-md text-on-surface placeholder:text-outline focus:outline-none focus:border-primary focus:shadow-[3px_3px_0px_#4338ca] transition-all"
                id="sub-cost"
                min="0"
                placeholder="49.00"
                required
                step="0.01"
                type="number"
                value={cost}
                onChange={(e) => setCost(e.target.value)}
              />
            </div>
          </div>

          <div className="flex flex-col gap-1">
            <span className="font-label-md text-label-md text-on-surface uppercase font-bold">
              Billing Frequency
            </span>
            <div className="relative">
              <select
                className="form-select w-full appearance-none bg-surface-container-lowest border-2 border-on-surface rounded-lg px-space-md py-2 font-body-md text-on-surface focus:outline-none focus:border-primary focus:shadow-[3px_3px_0px_#4338ca] transition-all cursor-pointer"
                id="sub-cycle"
                required
                value={cycle}
                onChange={(e) => setCycle(e.target.value)}
              >
                {CYCLES.map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </select>
              <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-on-surface pointer-events-none">
                unfold_more
              </span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-space-sm">
          <div className="flex flex-col gap-1">
            <label
              className="font-label-md text-label-md text-on-surface uppercase font-bold"
              htmlFor="sub-date"
            >
              Renewal Date
            </label>
            <div className="relative">
              <input
                className="form-input w-full bg-surface-container-lowest border-2 border-on-surface rounded-lg px-space-md py-2 font-body-md text-on-surface focus:outline-none focus:border-primary focus:shadow-[3px_3px_0px_#4338ca] transition-all"
                id="sub-date"
                type="date"
                required
                value={date}
                onChange={(e) => setDate(e.target.value)}
              />
            </div>
          </div>

          <div className="flex flex-col gap-1">
            <label
              className="font-label-md text-label-md text-on-surface uppercase font-bold"
              htmlFor="payment-method"
            >
              Payment Method
            </label>
            <div className="relative">
              <select
                className="form-select w-full appearance-none bg-surface-container-lowest border-2 border-on-surface rounded-lg px-space-md py-2 font-body-md text-on-surface focus:outline-none focus:border-primary focus:shadow-[3px_3px_0px_#4338ca] transition-all cursor-pointer"
                id="payment-method"
                required
                value={paymentMethod}
                onChange={handlePaymentMethodChange}
              >
                {PAYMENT_METHODS.map((pm) => (
                  <option key={pm.value} value={pm.value}>
                    {pm.label}
                  </option>
                ))}
              </select>
              <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-on-surface pointer-events-none">
                expand_more
              </span>
            </div>
          </div>
        </div>

        <div
          className="flex flex-col gap-1"
          id="card-digits-container"
          style={{ display: showCardDigits ? 'flex' : 'none' }}
        >
          <label
            className="font-label-md text-label-md text-on-surface uppercase font-bold"
            htmlFor="card-digits"
          >
            Card Digits
          </label>
          <div className="relative">
            <input
              className="form-input w-full bg-surface-container-lowest border-2 border-on-surface rounded-lg px-space-md py-2 font-tabular-stat text-title-md text-on-surface tracking-wider focus:outline-none focus:border-primary focus:shadow-[3px_3px_0px_#4338ca] transition-all"
              id="card-digits"
              maxLength={4}
              placeholder="1234"
              type="text"
              pattern="\d{4}"
              required={showCardDigits}
              value={cardDigits}
              onChange={(e) => setCardDigits(e.target.value)}
            />
            <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-secondary pointer-events-none">
              lock
            </span>
          </div>
        </div>

        <div className="pt-1">
          <button
            className="w-full flex items-center justify-center gap-space-sm bg-primary text-on-primary py-2.5 px-space-lg font-label-lg text-label-lg rounded-lg border-2 border-on-surface shadow-[4px_4px_0px_var(--shadow-color)] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0px_var(--shadow-color)] active:translate-x-1 active:translate-y-1 active:shadow-none transition-all cursor-pointer"
            type="submit"
            disabled={submitting}
          >
            <span className="material-symbols-outlined text-xl">add_circle</span>
            <span>{submitting ? 'Please wait...' : 'Add Subscription'}</span>
          </button>
        </div>
      </form>

      <div className="mt-auto flex items-center gap-space-sm p-2.5 bg-surface-container border-2 border-on-surface rounded-lg">
        <span className="material-symbols-outlined text-primary text-xl flex-shrink-0">
          auto_fix_high
        </span>
        <p className="font-body-sm text-body-sm text-on-surface-variant">
          Zero-lag billing synchronization automatically detects recurring charges against connected statements.
        </p>
      </div>
    </section>
  );
}
