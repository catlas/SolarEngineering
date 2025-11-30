import { MapPin, Calendar } from 'lucide-react';

const ProjectCard = ({ project }) => {
  const statusConfig = {
    'Идеен проект': { color: 'bg-blue-100 text-blue-800 border-blue-200', label: 'Идеен проект' },
    'Технически проект': { color: 'bg-yellow-100 text-yellow-800 border-yellow-200', label: 'Технически проект' },
    'Разрешително за строеж': { color: 'bg-orange-100 text-orange-800 border-orange-200', label: 'Разрешително за строеж' },
    'Строеж': { color: 'bg-purple-100 text-purple-800 border-purple-200', label: 'Строеж' },
    'Акт 15': { color: 'bg-green-100 text-green-800 border-green-200', label: 'Акт 15' },
  };

  const status = statusConfig[project.status] || statusConfig['Идеен проект'];

  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 border border-slate-200 overflow-hidden">
      <div className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <h3 className="text-lg font-bold text-slate-900 mb-2 leading-tight">
              {project.name}
            </h3>
            <div className="flex items-center gap-2 text-sm text-slate-600">
              <MapPin className="w-4 h-4" />
              <span>{project.location}</span>
              <span className="text-slate-400">•</span>
              <span className="font-medium">{project.capacity}</span>
            </div>
          </div>
        </div>

        <div className="mb-4">
          <span
            className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold border ${status.color}`}
          >
            {status.label}
          </span>
        </div>

        <div className="mb-4">
          <div className="flex items-center justify-between text-sm text-slate-600 mb-2">
            <span className="font-medium">Прогрес</span>
            <span className="font-bold text-slate-900">{project.progress}%</span>
          </div>
          <div className="w-full bg-slate-200 rounded-full h-2.5 overflow-hidden">
            <div
              className="bg-gradient-to-r from-blue-500 to-blue-600 h-2.5 rounded-full transition-all duration-300"
              style={{ width: `${project.progress}%` }}
            />
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs text-slate-500 pt-3 border-t border-slate-100">
          <Calendar className="w-3.5 h-3.5" />
          <span>Последна промяна: {project.lastUpdate}</span>
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;
