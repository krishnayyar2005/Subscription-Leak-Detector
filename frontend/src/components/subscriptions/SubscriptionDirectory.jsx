import { useState } from 'react';
import { deleteSubscription } from '../../services/subscriptionService.js';
import { buildOverlaps } from '../../utils/overlaps.js';
import FilterPills from './FilterPills.jsx';
import SubscriptionRow from './SubscriptionRow.jsx';

// Right-column subscription directory with search, category pills, table, and delete action (copied 1:1 from old_frontend/subscription/subscription.html & js/script.js).
export default function SubscriptionDirectory({ subs, analysis, loading, reload }) {
  const [filter, setFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = ['All', ...new Set(subs.map((s) => s.category))];
  const { overlaps } = buildOverlaps(analysis, subs);

  let filtered = subs.filter((s) => filter === 'All' || s.category === filter);
  if (searchQuery) {
    const queryLower = searchQuery.toLowerCase();
    filtered = filtered.filter((s) => s.name.toLowerCase().includes(queryLower));
  }

  const handleDelete = async (sub) => {
    if (window.confirm(`Are you sure you want to delete ${sub.name}?`)) {
      const res = await deleteSubscription(sub.id);
      if (res.ok) {
        await reload();
      } else {
        window.alert(res.data?.message || 'Failed to delete subscription');
      }
    }
  };

  return (
    <section className="lg:col-span-7 flex flex-col gap-space-lg">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-space-md bg-surface-container-lowest border-2 border-on-surface rounded-xl p-space-md shadow-[4px_4px_0px_#1a1a28]">
        <div className="relative flex-1">
          <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant">
            search
          </span>
          <input
            className="form-input form-input--search w-full pl-10 pr-space-md py-2 bg-surface-container-low border-2 border-on-surface rounded-lg font-body-md text-on-surface placeholder:text-outline focus:outline-none focus:border-primary focus:shadow-[2px_2px_0px_#4338ca]"
            id="sub-search"
            placeholder="Search subscriptions..."
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <FilterPills
          categories={categories}
          activeFilter={filter}
          loading={loading}
          onSelect={setFilter}
        />
      </div>

      <div className="bg-surface-container-lowest border-2 border-on-surface rounded-xl shadow-[4px_4px_0px_#1a1a28] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left data-table">
            <thead>
              <tr className="border-b-2 border-on-surface bg-surface-container-low">
                <th className="py-space-sm px-space-md font-label-md text-label-md text-on-surface uppercase">
                  Subscription
                </th>
                <th className="py-space-sm px-space-md font-label-md text-label-md text-on-surface uppercase">
                  Cycle
                </th>
                <th className="py-space-sm px-space-md font-label-md text-label-md text-on-surface uppercase">
                  Next Renewal
                </th>
                <th className="py-space-sm px-space-md font-label-md text-label-md text-on-surface uppercase text-right">
                  Monthly Cost
                </th>
                <th className="py-space-sm px-space-md font-label-md text-label-md text-on-surface uppercase text-center">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y-2 divide-on-surface" id="subscriptions-list-container">
              {!loading &&
                (filtered.length > 0 ? (
                  filtered.map((sub) => {
                    const isRedundant = Boolean(
                      overlaps.find((o) => o.category === sub.category && o.items[0].id !== sub.id)
                    );
                    return (
                      <SubscriptionRow
                        key={sub.id}
                        sub={sub}
                        isRedundant={isRedundant}
                        onDelete={handleDelete}
                      />
                    );
                  })
                ) : (
                  <tr>
                    <td colSpan="5" className="text-center font-body text-on-surface-variant p-4">
                      {filter !== 'All' || searchQuery
                        ? 'No subscriptions match the current filter.'
                        : 'No subscriptions added yet.'}
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
