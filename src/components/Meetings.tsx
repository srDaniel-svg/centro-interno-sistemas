import React from 'react';
import { Clock, MapPin, CalendarDays } from 'lucide-react';
import { SectionHeader } from './SectionHeader';
import { Meeting } from '../types';

const meetings: Meeting[] = [
  {
    id: '1',
    title: 'Final Exams Preparation',
    description: 'Strategies and tips for finals',
    date: '17 Dec 2025',
    time: '03:30 pm',
    location: 'Online - Zoom'
  },
  {
    id: '2',
    title: 'Project Collaboration',
    description: 'Networking and synergy with project groups',
    date: '9 Dec 2025',
    time: '01:00 pm',
    location: 'Science Building Room 303'
  }
];

export const Meetings: React.FC = () => {
  return (
    <section id="reuniones" className="py-8">
      <SectionHeader title="Próximas Reuniones" actionText="Ver todas" actionPath="/reuniones" />
      <div className="space-y-4">
        {meetings.map((meeting) => (
          <div key={meeting.id} className="bg-gray-850/50 border border-gray-800 rounded-xl p-6 hover:bg-gray-800 transition-colors">
            <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
              <div className="flex-1">
                <h3 className="text-xl font-semibold text-white mb-2">{meeting.title}</h3>
                <p className="text-gray-400 mb-4">{meeting.description}</p>
                <div className="flex flex-wrap gap-6 text-sm text-gray-300">
                  <div className="flex items-center gap-2">
                    <Clock size={18} className="text-gray-400" />
                    <span>{meeting.time}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin size={18} className="text-gray-400" />
                    <span>{meeting.location}</span>
                  </div>
                </div>
              </div>
              
              <div className="flex items-center gap-2 bg-gray-200 text-gray-900 px-4 py-2 rounded-full self-start font-medium text-sm">
                <CalendarDays size={18} />
                <span>{meeting.date}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};