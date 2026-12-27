import { useEffect, useState } from 'react';
import { getJson } from '../api/client.js';
import { CapabilityCard } from './CapabilityCard.js';

type Activity = { type: string; minutes?: number; points?: number };

export default function Activities() {
  const [activities, setActivities] = useState<Activity[]>();
  const [error, setError] = useState('');

  useEffect(() => {
    getJson<{ activities: Activity[] }>('/api/activities')
      .then((data) => setActivities(data.activities))
      .catch((reason: unknown) => setError(reason instanceof Error ? reason.message : 'Unable to load activities'));
  }, []);

  if (!activities && !error) return <CapabilityCard title="Activities" description="Track student activity minutes and points." loading />;
  if (error) return <CapabilityCard title="Activities" description="Track student activity minutes and points." error={error} />;
  if (!activities?.length) return <CapabilityCard title="Activities" description="Track student activity minutes and points." emptyText="No activities yet." />;

  return <section className="card h-100"><div className="card-body"><h2 className="h4">Activities</h2><ul className="list-group">
    {activities.map((activity, index) => <li className="list-group-item" key={`${activity.type}-${index}`}>
      {activity.type}{activity.minutes !== undefined ? ` - ${activity.minutes} minutes` : ''}{activity.points !== undefined ? ` - ${activity.points} points` : ''}
    </li>)}
  </ul></div></section>;
}
