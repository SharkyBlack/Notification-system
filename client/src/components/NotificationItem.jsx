export default function NotificationItem({ n, onMarkRead, onDelete }) {
  return (
    <div className={`p-4 transition-all border-b last:border-0 flex justify-between items-start gap-3 
      ${n.isRead ? 'bg-white opacity-60' : 'bg-blue-50/50 border-l-4 border-blue-500'}`}>
      <div className="flex-1">
        <p className="text-sm font-medium text-gray-800">{n.text}</p>
        <span className="text-[10px] text-gray-400 uppercase font-bold tracking-wider">
          {new Date(n.createdAt).toLocaleTimeString()}
        </span>
      </div>
      <div className="flex flex-col gap-2">
        {!n.isRead && (
          <button onClick={() => onMarkRead(n._id)} className="text-xs text-blue-600 hover:underline font-bold">Done</button>
        )}
        <button onClick={() => onDelete(n._id)} className="text-xs text-red-400 hover:text-red-600">Remove</button>
      </div>
    </div>
  );
}