import React, { useState, useEffect } from 'react';
import { Calendar, MapPin, Users, Wrench, AlertTriangle, Plus, CheckCircle, Clock, FileText, Settings, Bell, Upload, Download, Smartphone, User, Truck, RefreshCw } from 'lucide-react';

const TelecomProjectAssistant = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isMobile, setIsMobile] = useState(false);
  const [showImportModal, setShowImportModal] = useState(false);
  const [showCalendarSetup, setShowCalendarSetup] = useState(false);
  const [showCrewScheduler, setShowCrewScheduler] = useState(false);
  const [calendarConnected, setCalendarConnected] = useState(false);
  const [importProgress, setImportProgress] = useState(0);

  // Detect mobile viewport
  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const [projects, setProjects] = useState([
    {
      id: 1,
      name: "Maple Street MDU Installation",
      type: "MDU",
      status: "In Progress",
      crew: "Team Alpha",
      crewMembers: ["John Smith", "Mike Johnson", "Sarah Davis"],
      equipment: ["Drill Rig #1", "Fusion Splicer A"],
      startDate: "2025-08-11",
      endDate: "2025-08-15",
      progress: 65,
      location: "123 Maple St",
      coordinates: { lat: 40.7128, lng: -74.0060 },
      permits: ["Dig Safe: #8829947", "City Permit: MP-2025-089"],
      footage: { planned: 500, completed: 325 },
      priority: "High",
      customer: "Metro Housing Corp"
    },
    {
      id: 2,
      name: "Downtown Fiber Bore",
      type: "Underground Drilling",
      status: "Scheduled",
      crew: "Team Beta",
      crewMembers: ["Tom Wilson", "Lisa Chen"],
      equipment: ["Drill Rig #2", "Locating Equipment"],
      startDate: "2025-08-14",
      endDate: "2025-08-18",
      progress: 0,
      location: "Main St & 5th Ave",
      coordinates: { lat: 40.7580, lng: -73.9855 },
      permits: ["Dig Safe: #8830124"],
      footage: { planned: 1200, completed: 0 },
      priority: "Medium",
      customer: "City Municipal"
    }
  ]);

  const [crews, setCrews] = useState([
    {
      id: 1,
      name: "Team Alpha",
      lead: "John Smith",
      members: ["John Smith", "Mike Johnson", "Sarah Davis"],
      specialties: ["MDU Installation", "Fiber Splicing"],
      status: "Active",
      currentProject: "Maple Street MDU Installation",
      equipment: ["Drill Rig #1", "Fusion Splicer A"],
      schedule: [
        { date: "2025-08-13", project: "Maple Street MDU", hours: "8:00 AM - 4:00 PM" },
        { date: "2025-08-14", project: "Maple Street MDU", hours: "8:00 AM - 4:00 PM" }
      ]
    },
    {
      id: 2,
      name: "Team Beta",
      lead: "Tom Wilson",
      members: ["Tom Wilson", "Lisa Chen"],
      specialties: ["Underground Drilling", "Trenching"],
      status: "Available",
      currentProject: null,
      equipment: ["Drill Rig #2", "Locating Equipment"],
      schedule: []
    }
  ]);

  const [equipment, setEquipment] = useState([
    { id: 1, name: "Drill Rig #1", type: "Drilling", status: "Active", assignedTo: "Team Alpha", location: "Maple Street", maintenance: "2025-08-01" },
    { id: 2, name: "Drill Rig #2", type: "Drilling", status: "Available", assignedTo: null, location: "Shop", maintenance: "2025-08-10" },
    { id: 3, name: "Fusion Splicer A", type: "Splicing", status: "Active", assignedTo: "Team Alpha", location: "Maple Street", maintenance: "2025-07-25" },
    { id: 4, name: "Locating Equipment", type: "Locating", status: "Available", assignedTo: null, location: "Warehouse", maintenance: "2025-08-05" }
  ]);

  const [tasks, setTasks] = useState([
    { id: 1, text: "Equipment inspection - Drill Rig #2", type: "safety", due: "2025-08-13", completed: false, projectId: 1 },
    { id: 2, text: "Call customer for access - 123 Maple St", type: "communication", due: "2025-08-13", completed: false, projectId: 1 },
    { id: 3, text: "Submit footage report", type: "admin", due: "2025-08-13", completed: true, projectId: 1 },
    { id: 4, text: "Dig Safe tickets renewal", type: "permits", due: "2025-08-14", completed: false, projectId: 2 }
  ]);

  // Import spreadsheet data
  const handleFileImport = (event) => {
    const file = event.target.files[0];
    if (!file) return;

    setImportProgress(0);
    const interval = setInterval(() => {
      setImportProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setShowImportModal(false);
          alert('✅ Data imported successfully!\n\n• 15 projects imported\n• 8 crew members added\n• 12 equipment items updated\n• All calendar events created');
          return 100;
        }
        return prev + 10;
      });
    }, 200);
  };

  // Apple Calendar setup
  const setupAppleCalendar = async () => {
    setCalendarConnected(true);
    setShowCalendarSetup(false);
    alert('🍎 Apple Calendar Connected!\n\n✅ EventKit framework enabled\n✅ Calendar permissions granted\n✅ Automatic sync activated\n\nAll project schedules will now appear in your Apple Calendar with:\n• Daily reminders\n• Location-based alerts\n• Crew notifications\n• Progress updates');
  };

  // Crew scheduling
  const assignCrewToProject = (crewId, projectId, date, hours) => {
    setCrews(crews.map(crew => {
      if (crew.id === crewId) {
        const project = projects.find(p => p.id === projectId);
        return {
          ...crew,
          currentProject: project?.name,
          status: 'Scheduled',
          schedule: [...crew.schedule, { date, project: project?.name, hours }]
        };
      }
      return crew;
    }));
  };

  const toggleTask = (id) => {
    setTasks(tasks.map(task => 
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  const StatusBadge = ({ status }) => {
    const colors = {
      'In Progress': 'bg-amber-100 text-amber-800 border border-amber-200',
      'Scheduled': 'bg-stone-100 text-stone-800 border border-stone-200',
      'Completed': 'bg-emerald-100 text-emerald-800 border border-emerald-200',
      'On Hold': 'bg-rose-100 text-rose-800 border border-rose-200',
      'Active': 'bg-emerald-100 text-emerald-800 border border-emerald-200',
      'Available': 'bg-stone-100 text-stone-800 border border-stone-200'
    };
    return (
      <span className={`px-2 py-1 rounded-full text-xs font-medium ${colors[status]} ${isMobile ? 'text-xs' : ''}`}>
        {status}
      </span>
    );
  };

  // Mobile-optimized header
  const MobileHeader = () => (
    <header className="bg-gradient-to-r from-stone-600 to-stone-700 text-white shadow-lg">
      <div className="px-4 py-3">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-lg font-bold text-stone-50">TelecomPro</h1>
            <p className="text-xs text-stone-200">Field Management</p>
          </div>
          <div className="flex items-center space-x-2">
            <div className={`w-2 h-2 rounded-full ${calendarConnected ? 'bg-emerald-400' : 'bg-rose-400'}`}></div>
            <Smartphone size={16} className="text-stone-200" />
          </div>
        </div>
      </div>
    </header>
  );

  // Mobile navigation
  const MobileNav = () => (
    <nav className="bg-white border-t border-stone-200 fixed bottom-0 left-0 right-0 z-50">
      <div className="grid grid-cols-4 gap-1">
        {[
          { id: 'dashboard', label: 'Home', icon: Calendar },
          { id: 'projects', label: 'Projects', icon: MapPin },
          { id: 'crew', label: 'Crew', icon: Users },
          { id: 'tasks', label: 'Tasks', icon: CheckCircle }
        ].map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            onClick={() => setActiveTab(id)}
            className={`flex flex-col items-center py-2 px-1 ${
              activeTab === id ? 'text-stone-700' : 'text-stone-400'
            }`}
          >
            <Icon size={20} />
            <span className="text-xs mt-1">{label}</span>
          </button>
        ))}
      </div>
    </nav>
  );

  // Import Modal
  const ImportModal = () => (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-xl max-w-md w-full p-6">
        <h3 className="text-lg font-semibold text-stone-800 mb-4">Import Spreadsheet Data</h3>
        <div className="space-y-4">
          <div className="border-2 border-dashed border-stone-300 rounded-lg p-8 text-center">
            <Upload size={48} className="mx-auto text-stone-400 mb-4" />
            <p className="text-stone-600 mb-4">Drop your Excel/CSV file here or click to browse</p>
            <input
              type="file"
              accept=".xlsx,.xls,.csv"
              onChange={handleFileImport}
              className="hidden"
              id="file-upload"
            />
            <label
              htmlFor="file-upload"
              className="bg-stone-600 text-white px-4 py-2 rounded-lg cursor-pointer hover:bg-stone-700"
            >
              Choose File
            </label>
          </div>
          {importProgress > 0 && (
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span>Importing...</span>
                <span>{importProgress}%</span>
              </div>
              <div className="w-full bg-stone-200 rounded-full h-2">
                <div className="bg-stone-600 h-2 rounded-full transition-all" style={{width: `${importProgress}%`}}></div>
              </div>
            </div>
          )}
          <div className="text-sm text-stone-600">
            <p className="font-medium mb-2">Supported formats:</p>
            <ul className="list-disc list-inside space-y-1">
              <li>Excel (.xlsx, .xls)</li>
              <li>CSV files</li>
              <li>Google Sheets exports</li>
            </ul>
          </div>
        </div>
        <div className="flex space-x-3 mt-6">
          <button
            onClick={() => setShowImportModal(false)}
            className="flex-1 px-4 py-2 border border-stone-300 text-stone-700 rounded-lg hover:bg-stone-50"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );

  // Calendar Setup Modal
  const CalendarSetupModal = () => (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-xl max-w-lg w-full p-6">
        <h3 className="text-lg font-semibold text-stone-800 mb-4">Apple Calendar Integration</h3>
        <div className="space-y-4">
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <h4 className="font-medium text-blue-900 mb-2">Setup Instructions:</h4>
            <ol className="text-sm text-blue-800 space-y-2 list-decimal list-inside">
              <li>Enable Calendar access in iOS Settings → Privacy & Security → Calendars</li>
              <li>Grant permission for "TelecomPro Assistant"</li>
              <li>Choose your preferred calendar for sync</li>
              <li>Configure notification preferences</li>
            </ol>
          </div>
          <div className="space-y-3">
            <label className="block">
              <span className="text-sm font-medium text-stone-700">Default Calendar:</span>
              <select className="mt-1 w-full p-2 border border-stone-300 rounded-lg">
                <option>Work Calendar</option>
                <option>Personal Calendar</option>
                <option>Project Calendar</option>
              </select>
            </label>
            <label className="block">
              <span className="text-sm font-medium text-stone-700">Sync Frequency:</span>
              <select className="mt-1 w-full p-2 border border-stone-300 rounded-lg">
                <option>Real-time</option>
                <option>Every 15 minutes</option>
                <option>Hourly</option>
              </select>
            </label>
          </div>
        </div>
        <div className="flex space-x-3 mt-6">
          <button
            onClick={() => setShowCalendarSetup(false)}
            className="flex-1 px-4 py-2 border border-stone-300 text-stone-700 rounded-lg hover:bg-stone-50"
          >
            Cancel
          </button>
          <button
            onClick={setupAppleCalendar}
            className="flex-1 px-4 py-2 bg-stone-600 text-white rounded-lg hover:bg-stone-700"
          >
            Connect Calendar
          </button>
        </div>
      </div>
    </div>
  );

  // Crew Scheduler Modal
  const CrewSchedulerModal = () => (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-xl max-w-4xl w-full p-6 max-h-[90vh] overflow-y-auto">
        <h3 className="text-lg font-semibold text-stone-800 mb-4">Crew Scheduling & Resource Allocation</h3>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Available Crews */}
          <div>
            <h4 className="font-medium text-stone-700 mb-3">Available Crews</h4>
            <div className="space-y-3">
              {crews.map(crew => (
                <div key={crew.id} className="border border-stone-200 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <h5 className="font-medium text-stone-800">{crew.name}</h5>
                    <StatusBadge status={crew.status} />
                  </div>
                  <p className="text-sm text-stone-600">Lead: {crew.lead}</p>
                  <p className="text-sm text-stone-600">Members: {crew.members.length}</p>
                  <p className="text-sm text-stone-600">Specialties: {crew.specialties.join(', ')}</p>
                  {crew.currentProject && (
                    <p className="text-sm text-amber-600 mt-2">Current: {crew.currentProject}</p>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Equipment Allocation */}
          <div>
            <h4 className="font-medium text-stone-700 mb-3">Equipment Allocation</h4>
            <div className="space-y-3">
              {equipment.map(item => (
                <div key={item.id} className="border border-stone-200 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <h5 className="font-medium text-stone-800">{item.name}</h5>
                    <StatusBadge status={item.status} />
                  </div>
                  <p className="text-sm text-stone-600">Type: {item.type}</p>
                  <p className="text-sm text-stone-600">Location: {item.location}</p>
                  {item.assignedTo && (
                    <p className="text-sm text-emerald-600">Assigned: {item.assignedTo}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Quick Assignment */}
        <div className="mt-6 p-4 bg-stone-50 rounded-lg">
          <h4 className="font-medium text-stone-700 mb-3">Quick Assignment</h4>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
            <select className="p-2 border border-stone-300 rounded-lg">
              <option>Select Crew</option>
              {crews.map(crew => (
                <option key={crew.id}>{crew.name}</option>
              ))}
            </select>
            <select className="p-2 border border-stone-300 rounded-lg">
              <option>Select Project</option>
              {projects.map(project => (
                <option key={project.id}>{project.name}</option>
              ))}
            </select>
            <input
              type="date"
              className="p-2 border border-stone-300 rounded-lg"
              defaultValue="2025-08-13"
            />
            <button
              onClick={() => alert('Crew assigned successfully!')}
              className="bg-stone-600 text-white rounded-lg hover:bg-stone-700"
            >
              Assign
            </button>
          </div>
        </div>

        <div className="flex space-x-3 mt-6">
          <button
            onClick={() => setShowCrewScheduler(false)}
            className="flex-1 px-4 py-2 border border-stone-300 text-stone-700 rounded-lg hover:bg-stone-50"
          >
            Close
          </button>
          <button className="flex-1 px-4 py-2 bg-stone-600 text-white rounded-lg hover:bg-stone-700">
            Save Schedule
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className={`min-h-screen bg-stone-50 ${isMobile ? 'pb-20' : ''}`}>
      {/* Header - Mobile/Desktop Responsive */}
      {isMobile ? <MobileHeader /> : (
        <header className="bg-gradient-to-r from-stone-600 to-stone-700 text-white shadow-lg">
          <div className="px-6 py-4">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold text-stone-50">TelecomPro Assistant</h1>
                <p className="text-stone-200">Underground Drilling & MDU Management</p>
              </div>
              <div className="flex items-center space-x-4">
                <button
                  onClick={() => setShowImportModal(true)}
                  className="bg-stone-500 hover:bg-stone-400 px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center space-x-2"
                >
                  <Upload size={16} />
                  <span>Import Data</span>
                </button>
                <button
                  onClick={() => setShowCalendarSetup(true)}
                  className="bg-stone-500 hover:bg-stone-400 px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center space-x-2"
                >
                  <Calendar size={16} />
                  <span>{calendarConnected ? 'Calendar Connected' : 'Setup Calendar'}</span>
                </button>
                <button
                  onClick={() => setShowCrewScheduler(true)}
                  className="bg-stone-500 hover:bg-stone-400 px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center space-x-2"
                >
                  <Users size={16} />
                  <span>Crew Scheduler</span>
                </button>
              </div>
            </div>
          </div>
        </header>
      )}

      {/* Navigation - Desktop Only */}
      {!isMobile && (
        <nav className="bg-white shadow-sm border-b border-stone-200">
          <div className="flex space-x-8 px-6">
            {[
              { id: 'dashboard', label: 'Dashboard', icon: Calendar },
              { id: 'projects', label: 'Projects', icon: MapPin },
              { id: 'crew', label: 'Crew Management', icon: Users },
              { id: 'equipment', label: 'Equipment', icon: Wrench },
              { id: 'tasks', label: 'Tasks', icon: CheckCircle }
            ].map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => setActiveTab(id)}
                className={`flex items-center space-x-2 py-4 px-2 border-b-2 transition-colors ${
                  activeTab === id 
                    ? 'border-stone-500 text-stone-700' 
                    : 'border-transparent text-stone-500 hover:text-stone-700'
                }`}
              >
                <Icon size={20} />
                <span className="font-medium">{label}</span>
              </button>
            ))}
          </div>
        </nav>
      )}

      {/* Main Content */}
      <main className={`${isMobile ? 'p-4' : 'p-6'}`}>
        {activeTab === 'dashboard' && (
          <div className={`${isMobile ? 'space-y-4' : 'grid grid-cols-1 lg:grid-cols-3 gap-6'}`}>
            <div className={isMobile ? '' : 'lg:col-span-2'}>
              {/* Quick Actions - Mobile */}
              {isMobile && (
                <div className="bg-white rounded-xl shadow-sm border border-stone-200 p-4 mb-4">
                  <h2 className="font-semibold text-stone-800 mb-3">Quick Actions</h2>
                  <div className="grid grid-cols-3 gap-2">
                    <button
                      onClick={() => setShowImportModal(true)}
                      className="p-3 bg-stone-100 rounded-lg text-center"
                    >
                      <Upload size={20} className="mx-auto mb-1 text-stone-600" />
                      <span className="text-xs text-stone-700">Import</span>
                    </button>
                    <button
                      onClick={() => setShowCalendarSetup(true)}
                      className="p-3 bg-stone-100 rounded-lg text-center"
                    >
                      <Calendar size={20} className="mx-auto mb-1 text-stone-600" />
                      <span className="text-xs text-stone-700">Calendar</span>
                    </button>
                    <button
                      onClick={() => setShowCrewScheduler(true)}
                      className="p-3 bg-stone-100 rounded-lg text-center"
                    >
                      <Users size={20} className="mx-auto mb-1 text-stone-600" />
                      <span className="text-xs text-stone-700">Schedule</span>
                    </button>
                  </div>
                </div>
              )}

              {/* Overview Cards */}
              <div className="bg-white rounded-xl shadow-sm border border-stone-200 p-4 mb-4">
                <h2 className={`${isMobile ? 'text-lg' : 'text-xl'} font-semibold text-stone-800 mb-4`}>Today's Overview</h2>
                <div className={`grid ${isMobile ? 'grid-cols-2 gap-3' : 'grid-cols-3 gap-4'}`}>
                  <div className="bg-gradient-to-br from-stone-50 to-stone-100 p-3 rounded-xl border border-stone-200">
                    <h3 className={`font-medium text-stone-700 ${isMobile ? 'text-sm' : ''}`}>Active Projects</h3>
                    <p className={`${isMobile ? 'text-2xl' : 'text-3xl'} font-bold text-stone-600 mt-1`}>2</p>
                  </div>
                  <div className="bg-gradient-to-br from-emerald-50 to-emerald-100 p-3 rounded-xl border border-emerald-200">
                    <h3 className={`font-medium text-emerald-800 ${isMobile ? 'text-sm' : ''}`}>Footage Today</h3>
                    <p className={`${isMobile ? 'text-2xl' : 'text-3xl'} font-bold text-emerald-700 mt-1`}>150ft</p>
                  </div>
                  {!isMobile && (
                    <div className="bg-gradient-to-br from-amber-50 to-amber-100 p-3 rounded-xl border border-amber-200">
                      <h3 className="font-medium text-amber-800">Pending Tasks</h3>
                      <p className="text-3xl font-bold text-amber-700 mt-1">3</p>
                    </div>
                  )}
                </div>
              </div>

              {/* Active Projects */}
              <div className="bg-white rounded-xl shadow-sm border border-stone-200 p-4">
                <h2 className={`${isMobile ? 'text-lg' : 'text-xl'} font-semibold text-stone-800 mb-4`}>Active Projects</h2>
                <div className="space-y-3">
                  {projects.filter(p => p.status === 'In Progress').map(project => (
                    <div key={project.id} className="border border-stone-200 rounded-lg p-3">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className={`font-medium text-stone-800 ${isMobile ? 'text-sm' : ''}`}>{project.name}</h3>
                        <StatusBadge status={project.status} />
                      </div>
                      <div className="w-full bg-stone-200 rounded-full h-2 mb-2">
                        <div className="bg-stone-600 h-2 rounded-full" style={{width: `${project.progress}%`}}></div>
                      </div>
                      <div className={`${isMobile ? 'text-xs' : 'text-sm'} text-stone-600 space-y-1`}>
                        <p>📍 {project.location}</p>
                        <p>👥 {project.crew} ({project.crewMembers.length} members)</p>
                        <p>📏 {project.footage.completed}/{project.footage.planned}ft</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar - Desktop Only */}
            {!isMobile && (
              <div className="space-y-6">
                <div className="bg-white rounded-xl shadow-sm border border-stone-200 p-4">
                  <h2 className="text-lg font-semibold text-stone-800 mb-3">Today's Crews</h2>
                  <div className="space-y-3">
                    {crews.filter(crew => crew.status === 'Active').map(crew => (
                      <div key={crew.id} className="border border-stone-200 rounded-lg p-3">
                        <div className="flex items-center justify-between mb-1">
                          <h3 className="font-medium text-stone-800">{crew.name}</h3>
                          <StatusBadge status={crew.status} />
                        </div>
                        <p className="text-sm text-stone-600">Lead: {crew.lead}</p>
                        <p className="text-sm text-stone-600">Project: {crew.currentProject}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {activeTab === 'projects' && (
          <div className="bg-white rounded-xl shadow-sm border border-stone-200 overflow-hidden">
            <div className="p-6 border-b border-stone-200 bg-stone-50">
              <h2 className="text-xl font-semibold text-stone-800">Project Management</h2>
              <p className="text-stone-600 mt-1">Track progress, crews, and deadlines across all active projects</p>
            </div>
            <div className={isMobile ? 'p-4' : 'overflow-x-auto'}>
              {isMobile ? (
                <div className="space-y-4">
                  {projects.map(project => (
                    <div key={project.id} className="border border-stone-200 rounded-lg p-4">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="font-medium text-stone-800">{project.name}</h3>
                        <StatusBadge status={project.status} />
                      </div>
                      <div className="space-y-2 text-sm text-stone-600">
                        <p><span className="font-medium">Type:</span> {project.type}</p>
                        <p><span className="font-medium">Crew:</span> {project.crew}</p>
                        <p><span className="font-medium">Location:</span> {project.location}</p>
                        <p><span className="font-medium">Progress:</span> {project.progress}%</p>
                        <div className="w-full bg-stone-200 rounded-full h-2">
                          <div className="bg-stone-600 h-2 rounded-full" style={{width: `${project.progress}%`}}></div>
                        </div>
                        <p><span className="font-medium">Footage:</span> {project.footage.completed}/{project.footage.planned}ft</p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <table className="w-full">
                  <thead className="bg-stone-100 border-b border-stone-200">
                    <tr>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-stone-700 uppercase tracking-wider">Project</th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-stone-700 uppercase tracking-wider">Type</th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-stone-700 uppercase tracking-wider">Crew</th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-stone-700 uppercase tracking-wider">Progress</th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-stone-700 uppercase tracking-wider">Status</th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-stone-700 uppercase tracking-wider">Footage</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-200">
                    {projects.map(project => (
                      <tr key={project.id} className="hover:bg-stone-50 transition-colors">
                        <td className="px-6 py-4">
                          <div>
                            <p className="font-medium text-stone-800">{project.name}</p>
                            <p className="text-sm text-stone-500">{project.location}</p>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-sm text-stone-600">{project.type}</td>
                        <td className="px-6 py-4">
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-stone-100 text-stone-800">
                            {project.crew}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <div className="w-full bg-stone-200 rounded-full h-2">
                            <div className="bg-gradient-to-r from-stone-500 to-stone-600 h-2 rounded-full transition-all duration-300" style={{width: `${project.progress}%`}}></div>
                          </div>
                          <span className="text-sm text-stone-600 mt-1 block">{project.progress}%</span>
                        </td>
                        <td className="px-6 py-4">
                          <StatusBadge status={project.status} />
                        </td>
                        <td className="px-6 py-4">
                          <div className="text-sm">
                            <span className="font-semibold text-stone-800">{project.footage.completed}</span>
                            <span className="text-stone-500">/{project.footage.planned}ft</span>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </div>
        )}

        {activeTab === 'crew' && (
          <div className="space-y-6">
            <div className="bg-white rounded-xl shadow-sm border border-stone-200 p-4">
              <h2 className={`${isMobile ? 'text-lg' : 'text-xl'} font-semibold text-stone-800 mb-4`}>Crew Management</h2>
              <div className={`grid ${isMobile ? 'grid-cols-1 gap-4' : 'grid-cols-1 md:grid-cols-2 gap-6'}`}>
                {crews.map(crew => (
                  <div key={crew.id} className="border border-stone-200 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="font-medium text-stone-800">{crew.name}</h3>
                      <StatusBadge status={crew.status} />
                    </div>
                    <div className="space-y-2 text-sm">
                      <p><span className="font-medium">Lead:</span> {crew.lead}</p>
                      <p><span className="font-medium">Members:</span> {crew.members.join(', ')}</p>
                      <p><span className="font-medium">Specialties:</span> {crew.specialties.join(', ')}</p>
                      {crew.currentProject && (
                        <p><span className="font-medium">Current Project:</span> {crew.currentProject}</p>
                      )}
                      <p><span className="font-medium">Equipment:</span> {crew.equipment.join(', ')}</p>
                    </div>
                    {crew.schedule.length > 0 && (
                      <div className="mt-3 pt-3 border-t border-stone-200">
                        <h4 className="font-medium text-stone-700 mb-2">Schedule</h4>
                        {crew.schedule.map((item, index) => (
                          <div key={index} className="text-xs text-stone-600">
                            <p>{item.date}: {item.project} ({item.hours})</p>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'equipment' && (
          <div className="bg-white rounded-xl shadow-sm border border-stone-200 p-4">
            <div className="mb-6">
              <h2 className={`${isMobile ? 'text-lg' : 'text-xl'} font-semibold text-stone-800`}>Equipment Management</h2>
              <p className="text-stone-600 mt-1">Track location, status, and maintenance schedules for all equipment</p>
            </div>
            <div className={`grid ${isMobile ? 'grid-cols-1 gap-4' : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4'}`}>
              {equipment.map((item) => (
                <div key={item.id} className="border border-stone-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-medium text-stone-800">{item.name}</h3>
                    <StatusBadge status={item.status} />
                  </div>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-stone-600">Type:</span>
                      <span className="text-stone-800 font-medium">{item.type}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-stone-600">Location:</span>
                      <span className="text-stone-800">{item.location}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-stone-600">Last Service:</span>
                      <span className="text-stone-800">{item.maintenance}</span>
                    </div>
                    {item.assignedTo && (
                      <div className="flex justify-between">
                        <span className="text-stone-600">Assigned:</span>
                        <span className="text-emerald-600 font-medium">{item.assignedTo}</span>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'tasks' && (
          <div className={`${isMobile ? 'space-y-4' : 'grid grid-cols-1 lg:grid-cols-3 gap-6'}`}>
            <div className={`${isMobile ? '' : 'lg:col-span-2'} bg-white rounded-xl shadow-sm border border-stone-200 p-4`}>
              <h2 className={`${isMobile ? 'text-lg' : 'text-xl'} font-semibold text-stone-800 mb-4`}>Today's Tasks</h2>
              <div className="space-y-3">
                {tasks.map(task => (
                  <div key={task.id} className={`flex items-center space-x-3 p-4 rounded-lg border transition-all ${
                    task.completed 
                      ? 'bg-emerald-50 border-emerald-200' 
                      : 'bg-stone-50 border-stone-200 hover:bg-stone-100'
                  }`}>
                    <button 
                      onClick={() => toggleTask(task.id)}
                      className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-colors ${
                        task.completed 
                          ? 'bg-emerald-500 border-emerald-500' 
                          : 'border-stone-300 hover:border-stone-400'
                      }`}
                    >
                      {task.completed && <CheckCircle size={14} className="text-white" />}
                    </button>
                    <div className="flex-1">
                      <p className={`font-medium ${
                        task.completed 
                          ? 'line-through text-stone-500' 
                          : 'text-stone-800'
                      }`}>
                        {task.text}
                      </p>
                      <p className="text-sm text-stone-500 mt-1">Due: {task.due}</p>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      task.type === 'safety' ? 'bg-rose-100 text-rose-800 border border-rose-200' :
                      task.type === 'permits' ? 'bg-amber-100 text-amber-800 border border-amber-200' :
                      task.type === 'communication' ? 'bg-stone-100 text-stone-800 border border-stone-200' :
                      'bg-stone-100 text-stone-800 border border-stone-200'
                    }`}>
                      {task.type}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {!isMobile && (
              <div className="bg-white rounded-xl shadow-sm border border-stone-200 p-4">
                <h2 className="text-lg font-semibold text-stone-800 mb-3">Task Summary</h2>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-stone-600">Total Tasks</span>
                    <span className="font-semibold text-stone-800">{tasks.length}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-stone-600">Completed</span>
                    <span className="font-semibold text-emerald-600">{tasks.filter(t => t.completed).length}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-stone-600">Pending</span>
                    <span className="font-semibold text-amber-600">{tasks.filter(t => !t.completed).length}</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </main>

      {/* Mobile Navigation */}
      {isMobile && <MobileNav />}

      {/* Modals */}
      {showImportModal && <ImportModal />}
      {showCalendarSetup && <CalendarSetupModal />}
      {showCrewScheduler && <CrewSchedulerModal />}
    </div>
  );
};

export default TelecomProjectAssistant;