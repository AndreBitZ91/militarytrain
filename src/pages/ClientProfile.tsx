import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '../db/db';
import { ArrowLeft, Edit, Activity, Target, AlertTriangle } from 'lucide-react';

const ClientProfile: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const clientId = Number(id);

  const client = useLiveQuery(() => db.clients.get(clientId), [clientId]);
  const evaluations = useLiveQuery(() => db.evaluations.where('clientId').equals(clientId).reverse().toArray(), [clientId]);

  if (!client) return <div className="text-white font-mono p-8">LOADING DOSSIER...</div>;

  const latestEval = evaluations?.[0];

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4 mb-8">
        <Link to="/clients" className="text-gray-400 hover:text-white transition-colors">
          <ArrowLeft size={24} />
        </Link>
        <div>
          <h2 className="text-3xl font-bold font-archivo tracking-wider text-white">OPERATOR DOSSIER</h2>
          <p className="text-gray-400 font-mono text-sm mt-1">ID: {clientId.toString().padStart(4, '0')}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Info Column */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-[#1E1E1E] border border-[#3D3D3D] rounded-sm p-6 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-10">
              <Target size={100} />
            </div>

            <div className="text-tactical-yellow font-bold font-mono text-sm mb-1">{client.militaryRank.toUpperCase()}</div>
            <h3 className="text-2xl font-bold font-archivo text-white mb-6 uppercase">{client.name}</h3>

            <div className="space-y-4 font-mono text-sm text-gray-300">
              <div className="flex justify-between border-b border-[#2C2C2C] pb-2">
                <span className="text-gray-500">AGE</span>
                <span>{client.age}</span>
              </div>
              <div className="flex justify-between border-b border-[#2C2C2C] pb-2">
                <span className="text-gray-500">SEX</span>
                <span className="uppercase">{client.gender}</span>
              </div>
              <div className="flex justify-between border-b border-[#2C2C2C] pb-2">
                <span className="text-gray-500">COMMS</span>
                <span className="uppercase text-right">{client.contact}</span>
              </div>
            </div>

            <div className="mt-6 space-y-2">
              <div className="text-xs font-mono text-gray-500">PRIMARY DIRECTIVE (GOAL)</div>
              <div className="bg-[#13140F] border border-[#2C2C2C] p-3 text-sm font-mono text-tactical-orange uppercase">
                {client.goals}
              </div>
            </div>

            <div className="mt-4 space-y-2">
              <div className="text-xs font-mono text-gray-500 flex items-center gap-1">
                <AlertTriangle size={12} className="text-red-500" /> MEDICAL HISTORY
              </div>
              <div className="bg-[#13140F] border border-[#2C2C2C] p-3 text-sm font-mono text-gray-300 uppercase">
                {client.injuryHistory}
              </div>
            </div>

            <div className="mt-8 pt-4 border-t border-[#3D3D3D]">
              <Link
                to={`/clients/${client.id}/edit`}
                className="flex items-center justify-center gap-2 w-full border border-gray-600 hover:border-white text-gray-300 hover:text-white py-2 text-sm font-mono transition-colors rounded-sm"
              >
                <Edit size={16} /> EDIT DOSSIER
              </Link>
            </div>
          </div>
        </div>

        {/* Data Column */}
        <div className="lg:col-span-2 space-y-6">
          {/* Actions */}
          <div className="grid grid-cols-2 gap-4">
            <Link
              to={`/evaluations/new/${client.id}`}
              className="bg-tactical-orange hover:bg-orange-600 text-white p-4 flex flex-col items-center justify-center gap-2 font-bold font-archivo rounded-sm transition-colors"
            >
              <Activity size={24} />
              <span>NEW EVALUATION</span>
            </Link>
            <Link
              to={`/workouts/assign/${client.id}`}
              className="bg-[#2C2C2C] hover:bg-[#3D3D3D] border border-[#3D3D3D] text-white p-4 flex flex-col items-center justify-center gap-2 font-bold font-archivo rounded-sm transition-colors"
            >
              <Target size={24} className="text-military-green" />
              <span>ASSIGN MISSION</span>
            </Link>
          </div>

          {/* Latest Eval Summary */}
          <div className="bg-[#1E1E1E] border border-[#3D3D3D] rounded-sm p-6">
            <h3 className="font-archivo font-bold text-lg border-b border-[#3D3D3D] pb-2 mb-4">LATEST INTELLIGENCE</h3>

            {!latestEval ? (
              <div className="text-center py-8 text-gray-500 font-mono text-sm border-2 border-dashed border-[#3D3D3D] rounded-sm">
                NO BASELINE DATA. RUN INITIAL EVALUATION.
              </div>
            ) : (
              <div>
                <div className="text-xs font-mono text-gray-500 mb-4">LOG DATE: {new Date(latestEval.date).toLocaleDateString()}</div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                  <DataBox label="WEIGHT" value={`${latestEval.weight} kg`} />
                  <DataBox label="BODY FAT" value={`${latestEval.bodyFat}%`} color="text-tactical-orange" />
                  <DataBox label="MUSCLE" value={`${latestEval.skeletalMuscle}%`} color="text-military-green" />
                  <DataBox label="RANK" value={latestEval.calculatedRank.toUpperCase()} color="text-tactical-yellow" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                   <div className="bg-[#13140F] border border-[#2C2C2C] p-3">
                     <div className="text-xs font-mono text-red-500 mb-1">IDENTIFIED WEAKNESSES</div>
                     <div className="text-sm font-mono text-gray-300 uppercase">{latestEval.weakPoints}</div>
                   </div>
                   <div className="bg-[#13140F] border border-[#2C2C2C] p-3">
                     <div className="text-xs font-mono text-military-green mb-1">RECOMMENDED ACTION</div>
                     <div className="text-sm font-mono text-gray-300 uppercase">{latestEval.recommendedPlan}</div>
                   </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

const DataBox = ({ label, value, color = "text-white" }: any) => (
  <div className="bg-[#13140F] border border-[#2C2C2C] p-3 flex flex-col justify-center items-center">
    <div className="text-[10px] font-mono text-gray-500 mb-1">{label}</div>
    <div className={`text-xl font-mono font-bold ${color}`}>{value}</div>
  </div>
);

export default ClientProfile;
