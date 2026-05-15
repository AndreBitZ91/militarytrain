import React, { useState } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import { db, Exercise } from '../db/db';
import { Search, Plus, Save, GripVertical, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const WorkoutBuilder: React.FC = () => {
  const navigate = useNavigate();
  const [workoutName, setWorkoutName] = useState('');
  const [workoutType, setWorkoutType] = useState('FULL BODY CIRCUIT');
  const [searchTerm, setSearchTerm] = useState('');

  const [selectedExercises, setSelectedExercises] = useState<(Exercise & { sets: number, reps: number, rest: number, load: number })[]>([]);

  const exercises = useLiveQuery(() => db.exercises.toArray()) || [];

  const filteredExercises = exercises.filter(e =>
    e.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    e.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const addExercise = (ex: Exercise) => {
    setSelectedExercises([...selectedExercises, { ...ex, sets: 3, reps: 10, rest: 60, load: 0 }]);
  };

  const removeExercise = (index: number) => {
    const newEx = [...selectedExercises];
    newEx.splice(index, 1);
    setSelectedExercises(newEx);
  };

  const updateExerciseDetail = (index: number, field: string, value: number) => {
    const newEx = [...selectedExercises];
    (newEx[index] as any)[field] = value;
    setSelectedExercises(newEx);
  };

  const handleSave = async () => {
    if (!workoutName || selectedExercises.length === 0) return;

    try {
      const templateId = await db.workoutTemplates.add({
        name: workoutName,
        type: workoutType,
        estimatedDuration: selectedExercises.length * 5 // rough estimate
      });

      for (let i = 0; i < selectedExercises.length; i++) {
        const ex = selectedExercises[i];
        await db.workoutExercises.add({
          workoutId: templateId as number,
          exerciseId: ex.id!,
          sets: ex.sets,
          reps: ex.reps,
          restSeconds: ex.rest,
          load: ex.load,
          order: i
        });
      }

      alert("Mission Saved to Armory");
      navigate('/');
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <div className="h-full flex flex-col space-y-6">
      <header>
        <h2 className="text-3xl font-bold font-archivo tracking-wider text-white">MISSION PLANNER</h2>
        <p className="text-gray-400 font-mono text-sm mt-1">WORKOUT BUILDER CONSOLE</p>
      </header>

      {/* Configurator */}
      <div className="bg-[#1E1E1E] border border-[#3D3D3D] p-4 flex gap-4 rounded-sm">
        <div className="flex-1">
          <label className="text-[10px] font-mono text-gray-500 block mb-1">MISSION DESIGNATION</label>
          <input
            type="text"
            placeholder="e.g. ALPHA SQUAD COND."
            value={workoutName}
            onChange={e => setWorkoutName(e.target.value)}
            className="w-full bg-[#13140F] border border-[#3D3D3D] text-white px-3 py-2 font-mono text-sm focus:outline-none focus:border-tactical-orange"
          />
        </div>
        <div className="w-64">
          <label className="text-[10px] font-mono text-gray-500 block mb-1">MISSION TYPE</label>
          <select
            value={workoutType}
            onChange={e => setWorkoutType(e.target.value)}
            className="w-full bg-[#13140F] border border-[#3D3D3D] text-white px-3 py-2 font-mono text-sm focus:outline-none focus:border-tactical-orange appearance-none"
          >
            <option value="FULL BODY CIRCUIT">FULL BODY CIRCUIT</option>
            <option value="AMRAP">AMRAP</option>
            <option value="EMOM">EMOM</option>
            <option value="STRENGTH">STRENGTH (GREASE GROOVE)</option>
            <option value="ENDURANCE">ENDURANCE / CONDITIONING</option>
          </select>
        </div>
      </div>

      <div className="flex-1 flex gap-6 min-h-0">
        {/* Sidebar */}
        <div className="w-80 bg-[#1E1E1E] border border-[#3D3D3D] flex flex-col rounded-sm overflow-hidden">
          <div className="p-3 border-b border-[#3D3D3D] bg-[#2C2C2C]">
            <h3 className="font-archivo font-bold text-sm">ARMORY: DATABASE</h3>
          </div>
          <div className="p-3 border-b border-[#3D3D3D]">
            <div className="relative">
              <Search className="absolute left-2 top-1/2 transform -translate-y-1/2 text-gray-500" size={14} />
              <input
                type="text"
                placeholder="SEARCH..."
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
                className="w-full bg-[#13140F] border border-[#3D3D3D] text-white pl-8 pr-2 py-1 font-mono text-xs focus:outline-none"
              />
            </div>
          </div>
          <div className="flex-1 overflow-y-auto p-2 space-y-2">
            {filteredExercises.map(ex => (
              <div key={ex.id} className="bg-[#13140F] border border-[#2C2C2C] p-2 flex justify-between items-center group hover:border-military-green transition-colors">
                <div>
                  <div className="text-xs font-bold font-inter text-white">{ex.name.toUpperCase()}</div>
                  <div className="text-[10px] font-mono text-gray-500">{ex.category}</div>
                </div>
                <button
                  onClick={() => addExercise(ex)}
                  className="p-1 bg-[#2C2C2C] text-gray-400 group-hover:text-military-green group-hover:bg-[#3D3D3D] rounded-sm transition-colors"
                >
                  <Plus size={16} />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Main Board */}
        <div className="flex-1 bg-[#1E1E1E] border border-[#3D3D3D] flex flex-col rounded-sm overflow-hidden">
          <div className="p-3 border-b border-[#3D3D3D] bg-[#2C2C2C]">
            <h3 className="font-archivo font-bold text-sm">MISSION LOADOUT</h3>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {selectedExercises.length === 0 ? (
              <div className="h-full flex items-center justify-center text-gray-500 font-mono text-sm border-2 border-dashed border-[#3D3D3D] rounded-sm">
                NO EXERCISES ADDED. ACCESS ARMORY TO BUILD LOADOUT.
              </div>
            ) : (
              selectedExercises.map((ex, index) => (
                <div key={index} className="bg-[#13140F] border border-[#3D3D3D] p-3 flex items-center gap-4">
                  <div className="text-gray-500 cursor-move">
                    <GripVertical size={20} />
                  </div>
                  <div className="w-48">
                    <div className="text-sm font-bold font-inter text-white">{ex.name.toUpperCase()}</div>
                    <div className="text-[10px] font-mono text-tactical-yellow">{ex.category}</div>
                  </div>

                  <div className="flex-1 grid grid-cols-4 gap-4">
                    <HUDInput label="SETS" value={ex.sets} onChange={(v:any) => updateExerciseDetail(index, 'sets', v)} />
                    <HUDInput label="REPS" value={ex.reps} onChange={(v:any) => updateExerciseDetail(index, 'reps', v)} />
                    <HUDInput label="REST (S)" value={ex.rest} onChange={(v:any) => updateExerciseDetail(index, 'rest', v)} />
                    <HUDInput label="LOAD (KG)" value={ex.load} onChange={(v:any) => updateExerciseDetail(index, 'load', v)} />
                  </div>

                  <button onClick={() => removeExercise(index)} className="text-gray-500 hover:text-red-500 p-2">
                    <X size={20} />
                  </button>
                </div>
              ))
            )}
          </div>

          <div className="p-4 border-t border-[#3D3D3D] bg-[#13140F] flex justify-between items-center">
            <div className="font-mono text-sm text-gray-400">
              EXERCISES: <span className="text-white font-bold">{selectedExercises.length}</span>
            </div>
            <button
              onClick={handleSave}
              disabled={selectedExercises.length === 0 || !workoutName}
              className="bg-tactical-orange hover:bg-orange-600 disabled:opacity-50 disabled:cursor-not-allowed text-white px-8 py-2 flex items-center gap-2 font-bold font-archivo text-sm rounded-sm transition-colors"
            >
              <Save size={16} /> DEPLOY MISSION
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const HUDInput = ({ label, value, onChange }: any) => (
  <div className="bg-[#1E1E1E] border border-[#2C2C2C] p-1 flex flex-col items-center">
    <label className="text-[9px] font-mono text-gray-500 mb-1">{label}</label>
    <input
      type="number"
      value={value}
      onChange={e => onChange(Number(e.target.value))}
      className="w-full text-center bg-transparent text-white font-mono font-bold text-sm focus:outline-none"
    />
  </div>
);

export default WorkoutBuilder;
