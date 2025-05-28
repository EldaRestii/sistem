import { FaHome, FaTable, FaRegFileAlt, FaThList, FaRegChartBar } from 'react-icons/fa';
import { MdOutlineWidgets } from 'react-icons/md';
import { HiOutlineClipboardList } from 'react-icons/hi';

const Sidebar = () => {
  return (
    <div className="w-64 h-screen bg-white border-r border-gray-200 shadow-sm">
      <div className="flex items-center gap-2 p-4 text-purple-600 font-bold text-2xl">
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z"/></svg>
        <span>Purple</span>
      </div>
      <div className="px-4 py-2 text-sm font-semibold text-gray-400">Welcome</div>
      <div className="px-4 pb-4 border-b border-gray-200">
        <div className="flex items-center gap-2">
          <img className="w-10 h-10 rounded-full" src="https://randomuser.me/api/portraits/men/32.jpg" alt="user" />
          <div>
            <h4 className="text-sm font-semibold">David Grey. H</h4>
            <p className="text-xs text-gray-500">Project Manager</p>
          </div>
        </div>
      </div>
      <nav className="px-4 py-4 space-y-4">
        <SidebarItem icon={<FaHome />} label="Dashboard" />
        <SidebarItem icon={<MdOutlineWidgets />} label="Basic UI Elements" />
        <SidebarItem icon={<HiOutlineClipboardList />} label="Form Elements" />
        <SidebarItem icon={<FaTable />} label="Tables" />
        <div>
          <SidebarItem icon={<FaRegFileAlt />} label="Icons" />
          <div className="ml-6 mt-2 text-sm text-purple-600 font-medium">Material</div>
        </div>
        <SidebarItem icon={<FaRegChartBar />} label="Charts" />
      </nav>
    </div>
  );
};

const SidebarItem = ({ icon, label }) => (
  <div className="flex items-center gap-3 text-gray-700 hover:text-purple-600 cursor-pointer">
    <div className="text-lg">{icon}</div>
    <span>{label}</span>
  </div>
);

export default Sidebar;
