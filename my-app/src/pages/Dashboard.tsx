import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../App';
import { 
  BookOpenIcon, 
  CalendarIcon, 
  DocumentArrowDownIcon, 
  UserGroupIcon,
  ClockIcon
} from '@heroicons/react/24/outline';

const DashboardPage: React.FC = () => {
  const auth = useContext(AuthContext);

  const stats = [
    { name: 'Total Courses', value: '5', icon: BookOpenIcon, color: 'bg-blue-500' },
    { name: 'Study Materials', value: auth?.uploadedFiles.length || '0', icon: DocumentArrowDownIcon, color: 'bg-green-500' },
    { name: 'Upcoming Events', value: '3', icon: CalendarIcon, color: 'bg-purple-500' },
    { name: 'Active Users', value: '150+', icon: UserGroupIcon, color: 'bg-orange-500' },
  ];

  const recentActivity = [
    { action: 'Uploaded notes', subject: 'Data Structures', time: '2 hours ago' },
    { action: 'Downloaded paper', subject: 'Computer Networks', time: '4 hours ago' },
    { action: 'Posted event', subject: 'Tech Symposium', time: '1 day ago' },
    { action: 'Uploaded notes', subject: 'Database Systems', time: '2 days ago' },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
              <p className="text-gray-600 mt-1">Welcome back, {auth?.isAuthenticated ? 'Student' : 'Guest'}</p>
            </div>
            <div className="flex space-x-4">
              <Link
                to="/"
                className="bg-gray-200 hover:bg-gray-300 text-gray-800 px-4 py-2 rounded-lg transition-colors"
              >
                Back to Home
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat) => (
            <div key={stat.name} className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center">
                <div className={`${stat.color} rounded-lg p-3`}>
                  <stat.icon className="h-6 w-6 text-white" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">{stat.name}</p>
                  <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Recent Activity */}
        <div className="bg-white rounded-lg shadow">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">Recent Activity</h2>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {recentActivity.map((activity, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex items-center">
                    <ClockIcon className="h-5 w-5 text-gray-400 mr-3" />
                    <div>
                      <p className="text-sm font-medium text-gray-900">
                        {activity.action} - {activity.subject}
                      </p>
                    </div>
                  </div>
                  <span className="text-sm text-gray-500">{activity.time}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mt-8">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Link
              to="/upload"
              className="bg-blue-600 hover:bg-blue-700 text-white rounded-lg p-6 text-center transition-colors"
            >
              <DocumentArrowDownIcon className="h-8 w-8 mx-auto mb-2" />
              <p className="font-medium">Upload Study Materials</p>
            </Link>
            <Link
              to="/events"
              className="bg-purple-600 hover:bg-purple-700 text-white rounded-lg p-6 text-center transition-colors"
            >
              <CalendarIcon className="h-8 w-8 mx-auto mb-2" />
              <p className="font-medium">View Events</p>
            </Link>
            <Link
              to="/courses"
              className="bg-green-600 hover:bg-green-700 text-white rounded-lg p-6 text-center transition-colors"
            >
              <BookOpenIcon className="h-8 w-8 mx-auto mb-2" />
              <p className="font-medium">Browse Courses</p>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
