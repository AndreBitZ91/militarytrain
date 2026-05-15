import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { db } from '../db/db';
import { Save, ArrowLeft } from 'lucide-react';

const ClientForm: React.FC = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    gender: 'Male',
    contact: '',
    goals: '',
    injuryHistory: 'None',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const id = await db.clients.add({
        ...formData,
        age: parseInt(formData.age) || 0,
        militaryRank: 'Recruit', // Default starting rank
        createdAt: new Date().toISOString()
      });
      navigate(`/clients/${id}`);
    } catch (error) {
      console.error("Failed to save client", error);
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="flex items-center gap-4">
        <button onClick={() => navigate(-1)} className="text-gray-400 hover:text-white transition-colors">
          <ArrowLeft size={24} />
        </button>
        <div>
          <h2 className="text-3xl font-bold font-archivo tracking-wider text-white">NEW RECRUIT</h2>
          <p className="text-gray-400 font-mono text-sm mt-1">INITIAL DOSSIER CREATION</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="bg-[#1E1E1E] border border-[#3D3D3D] rounded-sm p-6 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-xs font-mono text-gray-400">OPERATOR NAME</label>
            <input
              type="text"
              name="name"
              required
              value={formData.name}
              onChange={handleChange}
              className="w-full bg-[#13140F] border border-[#3D3D3D] text-white px-3 py-2 font-mono text-sm focus:outline-none focus:border-tactical-orange rounded-sm uppercase"
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs font-mono text-gray-400">CONTACT FREQUENCY (PHONE/EMAIL)</label>
            <input
              type="text"
              name="contact"
              value={formData.contact}
              onChange={handleChange}
              className="w-full bg-[#13140F] border border-[#3D3D3D] text-white px-3 py-2 font-mono text-sm focus:outline-none focus:border-tactical-orange rounded-sm uppercase"
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs font-mono text-gray-400">AGE</label>
            <input
              type="number"
              name="age"
              required
              min="16"
              max="99"
              value={formData.age}
              onChange={handleChange}
              className="w-full bg-[#13140F] border border-[#3D3D3D] text-white px-3 py-2 font-mono text-sm focus:outline-none focus:border-tactical-orange rounded-sm"
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs font-mono text-gray-400">BIOLOGICAL SEX</label>
            <select
              name="gender"
              value={formData.gender}
              onChange={handleChange}
              className="w-full bg-[#13140F] border border-[#3D3D3D] text-white px-3 py-2 font-mono text-sm focus:outline-none focus:border-tactical-orange rounded-sm uppercase appearance-none"
            >
              <option value="Male">MALE</option>
              <option value="Female">FEMALE</option>
            </select>
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-xs font-mono text-gray-400">PRIMARY MISSION (GOALS)</label>
          <input
            type="text"
            name="goals"
            placeholder="e.g. SFAS Readiness, Fat Loss, Hypertrophy"
            required
            value={formData.goals}
            onChange={handleChange}
            className="w-full bg-[#13140F] border border-[#3D3D3D] text-white px-3 py-2 font-mono text-sm focus:outline-none focus:border-tactical-orange rounded-sm uppercase"
          />
        </div>

        <div className="space-y-2">
          <label className="text-xs font-mono text-gray-400">MEDICAL / INJURY HISTORY</label>
          <textarea
            name="injuryHistory"
            rows={3}
            value={formData.injuryHistory}
            onChange={handleChange}
            className="w-full bg-[#13140F] border border-[#3D3D3D] text-white px-3 py-2 font-mono text-sm focus:outline-none focus:border-tactical-orange rounded-sm uppercase"
          ></textarea>
        </div>

        <div className="pt-4 flex justify-end">
          <button
            type="submit"
            className="bg-tactical-orange hover:bg-orange-600 text-white px-6 py-2 flex items-center gap-2 font-bold font-archivo text-sm rounded-sm transition-colors"
          >
            <Save size={16} /> SUBMIT DOSSIER
          </button>
        </div>
      </form>
    </div>
  );
};

export default ClientForm;
