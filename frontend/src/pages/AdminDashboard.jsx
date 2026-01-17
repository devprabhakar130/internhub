import { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import api from '../utils/api';
import SkeletonLoader from '../components/SkeletonLoader';
import { getCompanyLogo, handleLogoError } from '../utils/logoUtils';

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('internships');
  const [internships, setInternships] = useState([]);
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAddModal, setShowAddModal] = useState(false);
  const [error, setError] = useState('');

  const [formData, setFormData] = useState({
    jobId: '',
    companyName: '',
    role: '',
    jobType: 'Remote',
    stipend: '',
    careerPageUrl: '',
    logoUrl: ''
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [iRes, aRes] = await Promise.all([
        api.get('/admin/internships'),
        api.get('/admin/applications')
      ]);

      if (iRes.data.success && aRes.data.success) {
        setInternships(iRes.data.data || []);
        setApplications(aRes.data.data || []);
      } else {
        throw new Error();
      }
    } catch {
      toast.error('Failed to load admin dashboard');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this internship?')) return;

    try {
      const res = await api.delete(`/admin/internships/${id}`);
      if (res.data.success) {
        toast.success('Internship deleted');
        fetchData();
      } else {
        throw new Error();
      }
    } catch {
      toast.error('Failed to delete internship');
    }
  };

  const handleAddInternship = async (e) => {
    e.preventDefault();
    setError('');

    try {
      const res = await api.post('/admin/internships', formData);
      if (res.data.success) {
        toast.success('Internship added');
        setShowAddModal(false);
        setFormData({
          jobId: '',
          companyName: '',
          role: '',
          jobType: 'Remote',
          stipend: '',
          careerPageUrl: '',
          logoUrl: ''
        });
        fetchData();
      } else {
        throw new Error();
      }
    } catch (err) {
      const msg =
        err.response?.data?.message ||
        err.response?.data?.errors?.[0]?.msg ||
        'Failed to add internship';
      setError(msg);
      toast.error(msg);
    }
  };

  const handleStatusUpdate = async (id, status) => {
    try {
      const res = await api.put(`/admin/applications/${id}/status`, { status });
      if (res.data.success) {
        toast.success(`Status updated to ${status}`);
        fetchData();
      } else {
        throw new Error();
      }
    } catch {
      toast.error('Failed to update status');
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

  const renderLogo = (companyName) => (
    <img
      src={getCompanyLogo(companyName)}
      alt={`${companyName} logo`}
      className="w-10 h-10 rounded-lg object-contain border border-gray-200 bg-white p-1 shadow-sm"
      onError={(e) => handleLogoError(e, companyName)}
      loading="lazy"
    />
  );

  if (loading) {
    return (
      <div className="min-h-[calc(100vh-4rem)] bg-gray-50 py-12 px-4">
        <SkeletonLoader count={5} type="table" />
      </div>
    );
  }

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-gray-50 py-12 px-4">
      <div className="max-w-7xl mx-auto">

        {/* HEADER */}
        <div className="mb-6 flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold">Admin Dashboard</h1>
            <p className="text-gray-600">Manage internships and applications</p>
          </div>
          {activeTab === 'internships' && (
            <button onClick={() => setShowAddModal(true)} className="btn-primary">
              Add Internship
            </button>
          )}
        </div>

        {/* TABS */}
        <div className="mb-6 border-b">
          <button
            onClick={() => setActiveTab('internships')}
            className={`mr-6 pb-2 ${
              activeTab === 'internships'
                ? 'border-b-2 border-primary-600 text-primary-600'
                : 'text-gray-500'
            }`}
          >
            Internships ({internships.length})
          </button>
          <button
            onClick={() => setActiveTab('applications')}
            className={`pb-2 ${
              activeTab === 'applications'
                ? 'border-b-2 border-primary-600 text-primary-600'
                : 'text-gray-500'
            }`}
          >
            Applications ({applications.length})
          </button>
        </div>

        {/* CONTENT */}
        {activeTab === 'internships' ? (
          <table className="min-w-full bg-white rounded-lg shadow">
            <tbody>
              {internships.map((i) => (
                <tr key={i._id} className="border-b">
                  <td className="p-4 flex items-center space-x-3">
                    {renderLogo(i.companyName)}
                    <span className="font-medium">{i.companyName}</span>
                  </td>
                  <td className="p-4">{i.role}</td>
                  <td className="p-4">
                    <span className={`px-2 py-1 rounded ${getJobTypeColor(i.jobType)}`}>
                      {i.jobType}
                    </span>
                  </td>
                  <td className="p-4">{i.stipend}</td>
                  <td className="p-4">{i.jobId}</td>
                  <td className="p-4 text-right">
                    <button
                      onClick={() => handleDelete(i._id)}
                      className="text-red-600 font-medium"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <table className="min-w-full bg-white rounded-lg shadow">
            <tbody>
              {applications.map((a) => (
                <tr key={a._id} className="border-b">
                  <td className="p-4">{a.userId?.name}</td>
                  <td className="p-4">{a.internshipId?.companyName}</td>
                  <td className="p-4">{a.internshipId?.role}</td>
                  <td className="p-4">
                    <span className={`px-2 py-1 rounded border ${getStatusColor(a.status)}`}>
                      {a.status}
                    </span>
                  </td>
                  <td className="p-4">
                    <select
                      value={a.status}
                      onChange={(e) => handleStatusUpdate(a._id, e.target.value)}
                      className="border rounded px-2 py-1"
                    >
                      <option value="Pending">Pending</option>
                      <option value="Approved">Approved</option>
                      <option value="Rejected">Rejected</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* ✅ ADD INTERNSHIP MODAL (RESTORED) */}
      {showAddModal && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
          onClick={() => setShowAddModal(false)}
        >
          <div
            className="bg-white rounded-xl shadow-2xl max-w-2xl w-full p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-2xl font-bold mb-6">Add New Internship</h3>

            {error && (
              <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded text-red-700">
                {error}
              </div>
            )}

            <form onSubmit={handleAddInternship} className="space-y-4">
              <input className="input-field" placeholder="Job ID" required
                value={formData.jobId}
                onChange={(e) => setFormData({ ...formData, jobId: e.target.value })}
              />
              <input className="input-field" placeholder="Company Name" required
                value={formData.companyName}
                onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
              />
              <input className="input-field" placeholder="Role" required
                value={formData.role}
                onChange={(e) => setFormData({ ...formData, role: e.target.value })}
              />
              <select className="input-field"
                value={formData.jobType}
                onChange={(e) => setFormData({ ...formData, jobType: e.target.value })}
              >
                <option>Remote</option>
                <option>Hybrid</option>
                <option>Onsite</option>
              </select>
              <input className="input-field" placeholder="Stipend" required
                value={formData.stipend}
                onChange={(e) => setFormData({ ...formData, stipend: e.target.value })}
              />
              <input className="input-field" placeholder="Career Page URL" required
                value={formData.careerPageUrl}
                onChange={(e) => setFormData({ ...formData, careerPageUrl: e.target.value })}
              />

              <div className="flex gap-3 pt-4">
                <button type="submit" className="flex-1 btn-primary">
                  Add Internship
                </button>
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="flex-1 btn-secondary"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
