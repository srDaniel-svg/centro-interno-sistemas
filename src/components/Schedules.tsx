import React from 'react';
import { BookOpen } from 'lucide-react';
import { SectionHeader } from './SectionHeader';
import { Schedule } from '../types';

const schedules: Schedule[] = [
  { id: '1', semester: 'Cuarto Semestre', title: 'Cuarto Semester Schedule' },
  { id: '2', semester: 'Cuarto Semestre', title: 'Fall Term Plan' },
  { id: '3', semester: 'Décimo Semestre', title: 'Graduation Event Layout' },
  { id: '4', semester: 'Décimo Semestre', title: 'Décimo Semester Schedule' },
  { id: '5', semester: 'Noveno Semestre', title: 'Noveno Semester Schedule' },
  { id: '6', semester: 'Noveno Semestre', title: 'Winter Assessments Roadmap' },
  { id: '7', semester: 'Octavo Semestre', title: 'Octavo Semester Schedule' },
  { id: '8', semester: 'Octavo Semestre', title: 'Summer Insights Program' },
  { id: '9', semester: 'Primer Semestre', title: 'Primer Semester Schedule' },
  { id: '10', semester: 'Primer Semestre', title: 'Freshers Orientation Timetable' },
  { id: '11', semester: 'Quinto Semestre', title: 'Post Mid-Term Agenda' },
  { id: '12', semester: 'Quinto Semestre', title: 'Quinto Semester Schedule' },
];

export const Schedules: React.FC = () => {
  return (
    <section id="horarios" className="py-8">
      <SectionHeader title="Horarios por Semestre" actionText="Ver todos" actionPath="/horarios" />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {schedules.map((item) => (
          <div key={item.id} className="group cursor-pointer bg-gray-850/50 border border-gray-800 hover:border-gray-600 rounded-xl p-4 flex items-center gap-4 transition-all">
            <div className="bg-[#0ea5e9] p-3 rounded-lg text-white">
              <BookOpen size={24} />
            </div>
            <div>
              <h4 className="font-semibold text-white text-sm group-hover:text-[#0ea5e9] transition-colors">{item.semester}</h4>
              <p className="text-gray-400 text-xs">{item.title}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};