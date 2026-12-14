import { Edit2, Trash2, Clock, CheckCircle2, Circle } from 'lucide-react';

const statusStyles = {
  pending: 'bg-amber-50 text-amber-700 border-amber-200',
  'in-progress': 'bg-blue-50 text-blue-700 border-blue-200',
  completed: 'bg-emerald-50 text-emerald-700 border-emerald-200',
};

const priorityStyles = {
  low: 'bg-slate-100 text-slate-700',
  medium: 'bg-orange-100 text-orange-700',
  high: 'bg-rose-100 text-rose-700',
};

const StatusIcon = ({ status }) => {
  if (status === 'completed') return <CheckCircle2 className="w-3.5 h-3.5" />;
  if (status === 'in-progress') return <Clock className="w-3.5 h-3.5" />;
  return <Circle className="w-3.5 h-3.5" />;
};

const TaskCard = ({ task, onEdit, onDelete }) => {
  return (
    <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm hover:shadow-md transition flex flex-col justify-between gap-4">
      <div>
        <div className="flex items-start justify-between gap-2 mb-3">
          <span
            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium border capitalize ${
              statusStyles[task.status] || statusStyles.pending
            }`}
          >
            <StatusIcon status={task.status} />
            {task.status.replace('-', ' ')}
          </span>
          <span
            className={`px-2.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wide ${
              priorityStyles[task.priority] || priorityStyles.medium
            }`}
          >
            {task.priority}
          </span>
        </div>

        <h3 className="text-base font-semibold text-slate-900 mb-1.5 line-clamp-2">
          {task.title}
        </h3>
        <p className="text-sm text-slate-600 line-clamp-3">
          {task.description || 'No description provided.'}
        </p>
      </div>

      <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
        <span>
          {task.assignedTo?.name ? `Assigned: ${task.assignedTo.name}` : 'Unassigned'}
        </span>
        <div className="flex items-center gap-1">
          <button
            onClick={() => onEdit(task)}
            className="p-1.5 text-slate-500 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition"
            title="Edit task"
          >
            <Edit2 className="w-4 h-4" />
          </button>
          <button
            onClick={() => onDelete(task._id)}
            className="p-1.5 text-slate-500 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition"
            title="Delete task"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default TaskCard;
