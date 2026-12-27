import { useEffect, useState } from 'react';
import { getJson } from '../api/client.js';
import { CapabilityCard } from './CapabilityCard.js';

type Team = { name: string; members?: string[] };

export default function Teams() {
  const [teams, setTeams] = useState<Team[]>();
  const [error, setError] = useState('');

  useEffect(() => {
    getJson<{ teams: Team[] }>('/api/teams')
      .then((data) => setTeams(data.teams))
      .catch((reason: unknown) => setError(reason instanceof Error ? reason.message : 'Unable to load teams'));
  }, []);

  if (!teams && !error) return <CapabilityCard title="Teams" description="Manage teams and members." loading />;
  if (error) return <CapabilityCard title="Teams" description="Manage teams and members." error={error} />;
  if (!teams?.length) return <CapabilityCard title="Teams" description="Manage teams and members." emptyText="No teams found." />;

  return <section className="card h-100"><div className="card-body"><h2 className="h4">Teams</h2><ul className="list-group">
    {teams.map((team) => <li className="list-group-item" key={team.name}>{team.name}{team.members?.length ? ` - ${team.members.length} member${team.members.length === 1 ? '' : 's'}` : ''}</li>)}
  </ul></div></section>;
}
