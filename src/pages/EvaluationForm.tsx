import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { db } from '../db/db';
import { Save, ArrowLeft, Minus, Plus, AlertCircle } from 'lucide-react';
import { useLiveQuery } from 'dexie-react-hooks';

const EvaluationForm: React.FC = () => {
  const { clientId } = useParams<{ clientId: string }>();
  const navigate = useNavigate();

  const client = useLiveQuery(() => db.clients.get(Number(clientId)), [clientId]);

  const [formData, setFormData] = useState({
    pushups: 0,
    pullups: 0,
    airSquats: 0,
    plank: 0,
    burpees: 0,
    run: 0,

    weight: 0,
    height: 0,
    bodyFat: 0,
    skeletalMuscle: 0,
    visceralFat: 0,
    waterPercent: 0,
    metabolism: 0,
  });

  const [result, setResult] = useState({
    rank: 'RECRUIT',
    weaknesses: 'AWAITING DATA',
    plan: 'AWAITING DATA'
  });

  // Simple auto-calculation logic for rank
  useEffect(() => {
    let rank = 'RECRUIT';
    let weaknesses = [];

    if (formData.pushups > 50 && formData.pullups > 10 && formData.run < 600) {
      rank = 'SPECIAL FORCES';
    } else if (formData.pushups > 40 && formData.pullups > 8) {
      rank = 'SERGEANT';
    } else if (formData.pushups > 20 && formData.pullups > 3) {
      rank = 'PRIVATE / CORPORAL';
    }

    if (formData.pullups < 4) weaknesses.push('Upper Body Pull');
    if (formData.pushups < 20) weaknesses.push('Upper Body Push');
    if (formData.plank < 60) weaknesses.push('Core Endurance');

    setResult({
      rank,
      weaknesses: weaknesses.length > 0 ? weaknesses.join(', ') : 'None Detected',
      plan: weaknesses.length > 0 ? `Focus on: ${weaknesses.join(', ')}` : 'Maintain current conditioning'
    });

  }, [formData]);

  const handleNumChange = (field: string, value: string | number) => {
    setFormData(prev => ({ ...prev, [field]: Number(value) || 0 }));
  };

  const handleIncrement = (field: string, amount: number) => {
    setFormData(prev => ({ ...prev, [field]: Math.max(0, (prev as any)[field] + amount) }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await db.evaluations.add({
        clientId: Number(clientId),
        date: new Date().toISOString(),
        ...formData,
        calculatedRank: result.rank,
        weakPoints: result.weaknesses,
        recommendedPlan: result.plan
      });

      // Update client rank
      if (client) {
         await db.clients.update(client.id!, { militaryRank: result.rank });
      }

      navigate(`/clients/${clientId}`);
    } catch (error) {
      console.error("Failed to save evaluation", error);
    }
  };

  if (!client) return <div className="text-white">Loading...</div>;

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="flex items-center gap-4 mb-6">
        <button onClick={() => navigate(-1)} className="text-gray-400 hover:text-white transition-colors">
          <ArrowLeft size={24} />
        </button>
        <div>
          <h2 className="text-3xl font-bold font-archivo tracking-wider text-white">BASELINE ASSESSMENT</h2>
          <p className="text-tactical-orange font-mono text-sm mt-1">TARGET: {client.name.toUpperCase()}</p>
        </div>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">

          {/* Physical Tests */}
          <div className="bg-[#1E1E1E] border border-[#3D3D3D] rounded-sm p-6">
            <h3 className="font-archivo font-bold text-lg border-b border-[#3D3D3D] pb-2 mb-4 text-white flex items-center gap-2">
               OPERATIONAL PHYSICAL EXAM
            </h3>

            <div className="space-y-4">
              <TestInput label="PUSH-UPS (2 MIN MAX)" field="pushups" value={formData.pushups} onChange={handleNumChange} onInc={handleIncrement} step={5} />
              <TestInput label="PULL-UPS (MAX DEAD HANG)" field="pullups" value={formData.pullups} onChange={handleNumChange} onInc={handleIncrement} step={1} />
              <TestInput label="AIR SQUATS (2 MIN MAX)" field="airSquats" value={formData.airSquats} onChange={handleNumChange} onInc={handleIncrement} step={5} />
              <TestInput label="BURPEES (1.5 MIN MAX)" field="burpees" value={formData.burpees} onChange={handleNumChange} onInc={handleIncrement} step={5} />
              <TestInput label="PLANK (SECONDS)" field="plank" value={formData.plank} onChange={handleNumChange} onInc={handleIncrement} step={10} />
              <TestInput label="RUN 2KM (SECONDS)" field="run" value={formData.run} onChange={handleNumChange} onInc={handleIncrement} step={30} />
            </div>
          </div>

          {/* Body Comp */}
          <div className="bg-[#1E1E1E] border border-[#3D3D3D] rounded-sm p-6">
             <h3 className="font-archivo font-bold text-lg border-b border-[#3D3D3D] pb-2 mb-4 text-white">
               PHYSIOLOGICAL DATA
            </h3>

            <div className="grid grid-cols-2 gap-4">
               <SimpleNumInput label="WEIGHT (KG)" field="weight" value={formData.weight} onChange={handleNumChange} />
               <SimpleNumInput label="HEIGHT (CM)" field="height" value={formData.height} onChange={handleNumChange} />
               <SimpleNumInput label="BODY FAT %" field="bodyFat" value={formData.bodyFat} onChange={handleNumChange} />
               <SimpleNumInput label="MUSCLE MASS %" field="skeletalMuscle" value={formData.skeletalMuscle} onChange={handleNumChange} />
               <SimpleNumInput label="VISCERAL FAT" field="visceralFat" value={formData.visceralFat} onChange={handleNumChange} />
               <SimpleNumInput label="WATER %" field="waterPercent" value={formData.waterPercent} onChange={handleNumChange} />
               <SimpleNumInput label="METABOLISM (KCAL)" field="metabolism" value={formData.metabolism} onChange={handleNumChange} />
            </div>
          </div>

        </div>

        {/* Live Assessment */}
        <div className="bg-[#13140F] border border-[#3D3D3D] rounded-sm p-6 mb-6 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none">
            <AlertCircle size={150} />
          </div>

          <h3 className="font-archivo font-bold text-lg border-b border-[#3D3D3D] pb-2 mb-4 text-tactical-orange">
            COMMAND ANALYSIS
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative z-10">
            <div>
              <div className="text-xs font-mono text-gray-500 mb-1">MILITARY RANK ACHIEVED</div>
              <div className="text-3xl font-bold font-archivo text-tactical-yellow">{result.rank}</div>
            </div>

            <div>
              <div className="text-xs font-mono text-gray-500 mb-1">WEAK POINTS IDENTIFIED</div>
              <div className="text-sm font-mono text-white uppercase">{result.weaknesses}</div>
            </div>

            <div>
              <div className="text-xs font-mono text-gray-500 mb-1">RECOMMENDED MISSION PLAN</div>
              <div className="text-sm font-mono text-military-green uppercase">{result.plan}</div>
            </div>
          </div>
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            className="bg-tactical-orange hover:bg-orange-600 text-white px-8 py-3 flex items-center gap-2 font-bold font-archivo text-lg rounded-sm transition-colors"
          >
            <Save size={20} /> COMMIT TO RECORDS
          </button>
        </div>
      </form>
    </div>
  );
};

const TestInput = ({ label, field, value, onChange, onInc, step }: any) => (
  <div className="flex items-center justify-between bg-[#13140F] border border-[#2C2C2C] p-2">
    <label className="text-xs font-mono text-gray-300 w-1/2">{label}</label>
    <div className="flex items-center gap-2 w-1/2 justify-end">
      <button type="button" onClick={() => onInc(field, -step)} className="p-1 bg-[#2C2C2C] hover:bg-[#3D3D3D] text-white"><Minus size={16}/></button>
      <input
        type="number"
        value={value}
        onChange={(e) => onChange(field, e.target.value)}
        className="w-16 text-center bg-transparent text-white font-mono font-bold focus:outline-none"
      />
      <button type="button" onClick={() => onInc(field, step)} className="p-1 bg-[#2C2C2C] hover:bg-[#3D3D3D] text-white"><Plus size={16}/></button>
    </div>
  </div>
);

const SimpleNumInput = ({ label, field, value, onChange }: any) => (
  <div className="space-y-1">
    <label className="text-[10px] font-mono text-gray-500">{label}</label>
    <input
      type="number"
      step="0.1"
      value={value}
      onChange={(e) => onChange(field, e.target.value)}
      className="w-full bg-[#13140F] border border-[#3D3D3D] text-white px-3 py-2 font-mono text-sm focus:outline-none focus:border-tactical-orange rounded-sm"
    />
  </div>
);

export default EvaluationForm;
