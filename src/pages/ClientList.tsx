import React, { useState } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '../db/db';
import { Link } from 'react-router-dom';
import { UserPlus, Search } from 'lucide-react';

const ClientList: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const clients = useLiveQuery(
    () => db.clients.toArray()
  );

  const filteredClients = clients?.filter(c =>
    c.name.toLowerCase().includes(searchTerm.toLowerCase())
  ) || [];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold font-archivo tracking-wider text-white">OPERATOR ROSTER</h2>
          <p className="text-gray-400 font-mono text-sm mt-1">CLIENT MANAGEMENT</p>
        </div>
        <Link
          to="/clients/new"
          className="bg-tactical-orange hover:bg-orange-600 text-white px-4 py-2 flex items-center gap-2 font-bold font-archivo text-sm rounded-sm transition-colors"
        >
          <UserPlus size={16} /> ENLIST OPERATOR
        </Link>
      </div>

      <div className="bg-[#1E1E1E] border border-[#3D3D3D] rounded-sm p-5">
        <div className="mb-6 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500" size={18} />
          <input
            type="text"
            placeholder="SEARCH OPERATORS..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-[#13140F] border border-[#3D3D3D] text-white pl-10 pr-4 py-2 font-mono text-sm focus:outline-none focus:border-military-green rounded-sm"
          />
        </div>

        {filteredClients.length === 0 ? (
          <div className="text-center py-12 text-gray-500 font-mono text-sm border-2 border-dashed border-[#3D3D3D] rounded-sm">
            NO OPERATORS FOUND.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredClients.map(client => (
              <div key={client.id} className="bg-[#2C2C2C] border border-[#3D3D3D] p-4 rounded-sm hover:border-military-green transition-colors relative group">
                <div className="text-xs font-mono text-tactical-yellow mb-1">{client.militaryRank.toUpperCase()}</div>
                <h3 className="text-lg font-bold font-archivo mb-2 text-white">{client.name.toUpperCase()}</h3>
                <div className="text-xs text-gray-400 font-mono mb-4">
                  <div>AGE: {client.age}</div>
                  <div>GOAL: {client.goals}</div>
                </div>
                <Link
                  to={`/clients/${client.id}`}
                  className="block w-full text-center border border-[#3D3D3D] group-hover:border-military-green group-hover:text-military-green py-2 text-xs font-mono transition-colors"
                >
                  ACCESS DOSSIER
                </Link>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ClientList;
