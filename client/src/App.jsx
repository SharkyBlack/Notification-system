import { useState, useEffect } from 'react';
import axios from 'axios';
import NotificationBell from './components/NotificationBell';
import NotificationItem from './components/NotificationItem';

const API_BASE = "http://localhost:5000/api/notifications";

function App() {
  const [notifications, setNotifications] = useState([]);
  const [isOpen, setIsOpen] = useState(false);

  const fetchNotifs = async () => {
    const res = await axios.get(API_BASE);
    setNotifications(res.data);
  };

  useEffect(() => {
    fetchNotifs();
    const interval = setInterval(fetchNotifs, 60000);
    return () => clearInterval(interval);
  }, []);

  const handleMarkRead = async (id) => {
    await axios.patch(`${API_BASE}/${id}`);
    fetchNotifs();
  };

  const handleDelete = async (id) => {
    await axios.delete(`${API_BASE}/${id}`);
    fetchNotifs();
  };

  const unreadCount = notifications.filter(n => !n.isRead).length;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 antialiased">
      {/* Header */}
      <header className="sticky top-0 z-40 w-full border-b bg-white/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto flex h-16 items-center justify-between px-6">
          <div className="text-xl font-black tracking-tighter text-blue-600">PURAB-NOTIFICATION-SYSTEM</div>
          
          <div className="relative">
            <NotificationBell count={unreadCount} onClick={() => setIsOpen(!isOpen)} />
            
            {isOpen && (
              <div className="absolute right-0 mt-4 w-80 origin-top-right rounded-xl border bg-white shadow-2xl ring-1 ring-black/5 focus:outline-none overflow-hidden">
                <div className="flex items-center justify-between bg-slate-50 px-4 py-3">
                  <h2 className="text-sm font-bold text-slate-700">Notifications</h2>
                  <span className="text-[10px] font-bold bg-blue-100 text-blue-600 px-2 py-0.5 rounded-full uppercase">
                    {unreadCount} New
                  </span>
                </div>
                
                <div className="max-h-100 overflow-y-auto">
                  {notifications.length === 0 ? (
                    <div className="p-8 text-center text-slate-400 text-sm italic">Nothing to see here yet...</div>
                  ) : (
                    notifications.map(n => (
                      <NotificationItem 
                        key={n._id} 
                        n={n} 
                        onMarkRead={handleMarkRead} 
                        onDelete={handleDelete} 
                      />
                    ))
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main className="max-w-4xl mx-auto pt-20 px-6 text-center">
        <h2 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-6xl mb-6">
          Real-time updates, <span className="text-blue-600">simulated simply.</span>
        </h2>
        <p className="text-lg text-slate-600 mb-10 max-w-2xl mx-auto">
           Notifications will update every 60 seconds automatically using Polling using setInterval.
        </p>
        <button 
          onClick={async () => { await axios.post(`${API_BASE}/seed`); fetchNotifs(); }}
          className="rounded-full bg-slate-900 px-8 py-4 text-sm font-semibold text-white shadow-lg hover:bg-slate-800 transition-all hover:scale-105 active:scale-95"
        >
          Simulate User Action
        </button>
      </main>
    </div>
  );
}

export default App;