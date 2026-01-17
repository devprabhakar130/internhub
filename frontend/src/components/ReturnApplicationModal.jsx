import { useState } from 'react';
import toast from 'react-hot-toast';
import api from '../utils/api';
import { removePendingApplication } from '../utils/applicationTracker';

const ReturnApplicationModal = ({ internship, onClose, onSuccess }) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleYes = async () => {
    setLoading(true);
    setError('');
    
    try {
      const response = await api.post('/applications', {
        internshipId: internship._id
      });
      
      if (response.data.success) {
        // Remove from pending applications
        removePendingApplication(internship._id);
        
        toast.success('Application saved successfully!', { 
          icon: '✅',
          duration: 3000
        });
        onSuccess && onSuccess();
        onClose();
      } else {
        throw new Error('Failed to submit application');
      }
    } catch (err) {
      const errorMsg = err.response?.data?.message || 'Failed to submit application. Please try again.';
      
      // If already applied, remove from pending anyway
      if (err.response?.status === 400 && (errorMsg.includes('already applied') || errorMsg.includes('already exists'))) {
        removePendingApplication(internship._id);
        toast.success('You have already applied for this internship!', { 
          icon: 'ℹ️',
          duration: 3000
        });
        onSuccess && onSuccess();
        onClose();
        return;
      }
      
      setError(errorMsg);
      toast.error(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  const handleNo = () => {
    // Remove from pending but don't save application
    removePendingApplication(internship._id);
    onClose();
  };

  return (
    <div 
      className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
      onClick={handleNo}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div 
        className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-8 transform transition-all animate-in fade-in zoom-in-95"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="text-center mb-6">
          <div className="w-16 h-16 mx-auto mb-4 bg-primary-100 rounded-full flex items-center justify-center">
            <svg className="w-8 h-8 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h3 id="modal-title" className="text-2xl font-bold text-gray-900 mb-2">
            Welcome Back!
          </h3>
          <p className="text-gray-600 text-lg">
            Have you submitted the application form on {internship.companyName}'s career page?
          </p>
        </div>
        
        {error && (
          <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
            {error}
          </div>
        )}

        <div className="flex flex-col space-y-3">
          <button
            onClick={handleYes}
            disabled={loading}
            className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed py-3 text-base font-semibold"
            aria-label="Yes, I have submitted"
          >
            {loading ? (
              <span className="flex items-center justify-center">
                <svg className="animate-spin -ml-1 mr-2 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Saving...
              </span>
            ) : (
              'Yes, I have submitted'
            )}
          </button>
          <button
            onClick={handleNo}
            disabled={loading}
            className="w-full btn-secondary disabled:opacity-50 disabled:cursor-not-allowed py-3 text-base font-semibold"
            aria-label="No, not yet"
          >
            No, not yet
          </button>
        </div>
        
        <p className="text-xs text-gray-500 text-center mt-4">
          Don't worry, you can apply again later if you haven't submitted yet.
        </p>
      </div>
    </div>
  );
};

export default ReturnApplicationModal;
