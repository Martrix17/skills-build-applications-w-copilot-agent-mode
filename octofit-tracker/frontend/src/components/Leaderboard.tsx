import { useEffect, useState } from 'react';
import { getJson } from '../api/client.js';
import { CapabilityCard } from './CapabilityCard.js';

type Entry = { teamName: string; totalPoints: number; rank: number };

export default function Leaderboard() {
  const [leaderboard, setLeaderboard] = useState<Entry[]>();
  const [error, setError] = useState('');

  useEffect(() => {
    getJson<{ leaderboard: Entry[] }>('/api/leaderboard')
      .then((data) => setLeaderboard(data.leaderboard))
      .catch((reason: unknown) => setError(reason instanceof Error ? reason.message : 'Unable to load leaderboard'));
  }, []);

  if (!leaderboard && !error) return <CapabilityCard title="Leaderboard" description="Compare team point totals." loading />;
  if (error) return <CapabilityCard title="Leaderboard" description="Compare team point totals." error={error} />;
  if (!leaderboard?.length) return <CapabilityCard title="Leaderboard" description="Compare team point totals." emptyText="No rankings or scores yet." />;

  return <section className="card h-100"><div className="card-body"><h2 className="h4">Leaderboard</h2><ol className="list-group list-group-numbered">
    {leaderboard.map((entry) => <li className="list-group-item" key={entry.teamName}>{entry.teamName} - {entry.totalPoints}</li>)}
  </ol></div></section>;
}
