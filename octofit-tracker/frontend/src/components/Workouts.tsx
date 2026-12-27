import { useEffect, useState } from 'react';
import { getJson } from '../api/client.js';
import { CapabilityCard } from './CapabilityCard.js';

type Suggestion = { title: string; reason?: string };

export default function Workouts() {
  const [suggestions, setSuggestions] = useState<Suggestion[]>();
  const [error, setError] = useState('');

  useEffect(() => {
    getJson<{ suggestions: Suggestion[] }>('/api/workouts/suggestions/mona%40example.com')
      .then((data) => setSuggestions(data.suggestions))
      .catch((reason: unknown) => setError(reason instanceof Error ? reason.message : 'Unable to load workout suggestions'));
  }, []);

  if (!suggestions && !error) return <CapabilityCard title="Workout suggestions" description="Recommend workouts from activity patterns." loading />;
  if (error) return <CapabilityCard title="Workout suggestions" description="Recommend workouts from activity patterns." error={error} />;
  if (!suggestions?.length) return <CapabilityCard title="Workout suggestions" description="Recommend workouts from activity patterns." emptyText="No workout suggestions yet." />;

  return <section className="card h-100"><div className="card-body"><h2 className="h4">Workout suggestions</h2><ul className="list-group">
    {suggestions.map((suggestion) => <li className="list-group-item" key={suggestion.title}><strong>{suggestion.title}</strong>{suggestion.reason ? ` - ${suggestion.reason}` : ''}</li>)}
  </ul></div></section>;
}
