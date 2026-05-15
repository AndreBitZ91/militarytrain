import React, { useEffect, useState } from 'react';
import { db } from '../db/db';
import { Activity, Users, ShieldAlert, CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

const Dashboard: React.FC = () => {
  const [stats, setStats] = useState({ clients: 0, evals: 0, workouts: 0 });
  const [recentClients, setRecentClients] = useState<any[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      const clientCount = await db.clients.count();
      const evalCount = await db.evaluations.count();
      const workoutCount = await db.clientWorkouts.count();
      const clients = await db.clients.orderBy('createdAt').reverse().limit(5).toArray();

      setStats({ clients: clientCount, evals: evalCount, workouts: workoutCount });
      setRecentClients(clients);
    };
    fetchData();
  }, []);

  return (
    <div className="space-y-6">
      <header>
        <h2 className="text-3xl font-bold font-archivo tracking-wider text-white">TACTICAL OVERVIEW</h2>
        <p className="text-gray-400 font-mono text-sm mt-1">REAL-TIME MISSION STATUS</p>
      </header>

      {/* HUD Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <StatCard title="ACTIVE OPERATORS" value={stats.clients} icon={Users} color="text-military-green" />
        <StatCard title="PENDING EVALS" value={stats.evals} icon={Activity} color="text-tactical-yellow" />
        <StatCard title="MISSION SUCCESS" value={stats.workouts > 0 ? "88%" : "N/A"} icon={CheckCircle} color="text-military-green" />
        <StatCard title="UNIT READINESS" value="STANDBY" icon={ShieldAlert} color="text-tactical-orange" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-8">
        {/* Main Table: Clients */}
        <div className="lg:col-span-2 bg-[#1E1E1E] border border-[#3D3D3D] rounded-sm p-5">
          <div className="flex justify-between items-center mb-4 pb-2 border-b border-[#3D3D3D]">
            <h3 className="font-archivo font-bold text-lg">OPERATOR ROSTER</h3>
            <Link to="/clients" className="text-xs font-mono text-tactical-orange hover:underline">VIEW ALL &gt;</Link>
          </div>

          {recentClients.length === 0 ? (
            <div className="text-center py-8 text-gray-500 font-mono text-sm">NO OPERATORS FOUND. ENLIST NEW RECRUITS.</div>
          ) : (
            <table className="w-full text-left text-sm">
              <thead className="text-xs font-mono text-gray-500 border-b border-[#3D3D3D]">
                <tr>
                  <th className="pb-2 font-normal">RANK</th>
                  <th className="pb-2 font-normal">NAME</th>
                  <th className="pb-2 font-normal">GOAL</th>
                  <th className="pb-2 font-normal text-right">ACTION</th>
                </tr>
              </thead>
              <tbody className="font-inter">
                {recentClients.map(c => (
                  <tr key={c.id} className="border-b border-[#2C2C2C] hover:bg-[#2C2C2C]">
                    <td className="py-3 text-tactical-yellow font-bold text-xs">{c.militaryRank.toUpperCase()}</td>
                    <td className="py-3">{c.name.toUpperCase()}</td>
                    <td className="py-3 text-gray-400 text-xs">{c.goals}</td>
                    <td className="py-3 text-right">
                      <Link to={`/clients/${c.id}`} className="text-xs font-mono text-military-green hover:text-white border border-military-green px-2 py-1 rounded-sm transition-colors">DOSSIER</Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

        {/* Sidebar: Upcoming Schedule */}
        <div className="bg-[#1E1E1E] border border-[#3D3D3D] rounded-sm p-5">
          <h3 className="font-archivo font-bold text-lg mb-4 pb-2 border-b border-[#3D3D3D]">PT SCHEDULE</h3>
          <div className="text-center py-8 text-gray-500 font-mono text-sm">
            AWAITING DEPLOYMENT
          </div>
        </div>
      </div>
    </div>
  );
};

const StatCard = ({ title, value, icon: Icon, color }: any) => (
  <div className="bg-[#1E1E1E] border border-[#3D3D3D] rounded-sm p-4 flex items-center relative overflow-hidden">
    <div className="absolute -right-4 -top-4 opacity-5">
      <Icon size={100} />
    </div>
    <div className="flex-1">
      <div className="text-xs font-mono text-gray-400 mb-1">{title}</div>
      <div className={`text-3xl font-mono font-bold ${color}`}>{value}</div>
    </div>
  </div>
);

export default Dashboard;
