import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import api from '../utils/api';
import SkeletonLoader from '../components/SkeletonLoader';
import { getCompanyLogo, handleLogoError } from '../utils/logoUtils';

const UserDashboard = () => {
  const [applications, setApplications] = useState([]);
  const [remainingInternships, setRemainingInternships] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState('applications');

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      setError('');
      const [appsRes, remainingRes] = await Promise.all([
        api.get('/applications/user'),
        api.get('/applications/remaining')
      ]);

      if (appsRes.data.success && remainingRes.data.success) {
        setApplications(appsRes.data.data || []);
        setRemainingInternships(remainingRes.data.data || []);
      } else {
        throw new Error('Failed to fetch data');
      }
    } catch (err) {
      const errorMsg =
        err.response?.data?.message ||
        'Failed to load dashboard data. Please try again.';
      setError(errorMsg);
      toast.error(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Approved':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'Rejected':
        return 'bg-red-100 text-red-800 border-red-200';
      case 'Pending':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getJobTypeColor = (type) => {
    switch (type) {
      case 'Remote':
        return 'bg-green-100 text-green-800';
      case 'Hybrid':
        return 'bg-blue-100 text-blue-800';
      case 'Onsite':
        return 'bg-purple-100 text-purple-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  // ✅ FIXED LOGO RENDERER (matches logoUtils.js exactly)
  const renderLogo = (companyName) => {
    const logoSrc = getCompanyLogo(companyName);

    return (
      <img
        src={logoSrc}
        alt={`${companyName} logo`}
        className="w-10 h-10 rounded-lg object-contain border border-gray-200 bg-white p-1 shadow-sm"
        onError={(e) => handleLogoError(e, companyName)}
        loading="lazy"
      />
    );
  };

  if (loading) {
    return (
      <div className="min-h-[calc(100vh-4rem)] bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="mb-8">
            <div className="h-8 bg-gray-200 rounded w-64 mb-2 animate-pulse"></div>
            <div className="h-4 bg-gray-200 rounded w-96 animate-pulse"></div>
          </div>
          <div className="overflow-hidden shadow ring-1 ring-black ring-opacity-5 rounded-lg">
            <table className="min-w-full divide-y divide-gray-300">
              <tbody className="divide-y divide-gray-200 bg-white">
                <SkeletonLoader count={5} type="table" />
              </tbody>
            </table>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            My Dashboard
          </h1>
          <p className="text-gray-600">
            Track your applications and discover new opportunities
          </p>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700">
            <p className="font-medium">{error}</p>
            <button
              onClick={fetchData}
              className="mt-2 text-primary-600 hover:text-primary-700 font-medium underline"
            >
              Try Again
            </button>
          </div>
        )}

        <div className="mb-6 border-b border-gray-200">
          <nav className="-mb-px flex space-x-8">
            <button
              onClick={() => setActiveTab('applications')}
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'applications'
                  ? 'border-primary-500 text-primary-600'
                  : 'border-transparent text-gray-500'
              }`}
            >
              My Applications ({applications.length})
            </button>
            <button
              onClick={() => setActiveTab('remaining')}
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'remaining'
                  ? 'border-primary-500 text-primary-600'
                  : 'border-transparent text-gray-500'
              }`}
            >
              Available Internships ({remainingInternships.length})
            </button>
          </nav>
        </div>

        {activeTab === 'applications' ? (
          <div className="overflow-hidden shadow ring-1 ring-black ring-opacity-5 rounded-lg">
            <table className="min-w-full divide-y divide-gray-300">
              <tbody className="divide-y divide-gray-200 bg-white">
                {applications.map((app) => (
                  <tr key={app._id}>
                    <td className="py-4 pl-4 pr-3">
                      <div className="flex items-center space-x-3">
                        {renderLogo(app.internshipId.companyName)}
                        <span className="font-medium text-gray-900">
                          {app.internshipId.companyName}
                        </span>
                      </div>
                    </td>
                    <td className="px-3 py-4">
                      {app.internshipId.role}
                    </td>
                    <td className="px-3 py-4">
                      <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${getJobTypeColor(app.internshipId.jobType)}`}>
                        {app.internshipId.jobType}
                      </span>
                    </td>
                    <td className="px-3 py-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(app.status)}`}>
                        {app.status}
                      </span>
                    </td>
                    <td className="px-3 py-4 text-sm text-gray-500">
                      {new Date(app.appliedAt).toLocaleDateString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {remainingInternships.map((internship) => (
              <div key={internship._id} className="card">
                <div className="flex items-center space-x-3 mb-3">
                  {renderLogo(internship.companyName)}
                  <div>
                    <h3 className="font-semibold">
                      {internship.companyName}
                    </h3>
                    <p className="text-sm text-gray-500">
                      Job ID: {internship.jobId}
                    </p>
                  </div>
                </div>

                <h4 className="text-lg font-medium mb-2">
                  {internship.role}
                </h4>

                <p className="text-primary-600 font-semibold">
                  {internship.stipend}
                </p>

                <Link to="/" className="block mt-4 btn-primary text-center">
                  Apply Now
                </Link>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default UserDashboard;
