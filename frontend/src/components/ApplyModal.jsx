import { useState } from 'react';
import toast from 'react-hot-toast';
import api from '../utils/api';

const ApplyModal = ({ internship, onClose, onSuccess }) => {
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
        onSuccess();
        // Open career page in new tab
        window.open(internship.careerPageUrl, '_blank', 'noopener,noreferrer');
        onClose();
      } else {
        throw new Error('Failed to submit application');
      }
    } catch (err) {
      const errorMsg = err.response?.data?.message || 'Failed to submit application. Please try again.';
      setError(errorMsg);
      toast.error(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  const handleNo = () => {
    // Open career page in new tab
    window.open(internship.careerPageUrl, '_blank', 'noopener,noreferrer');
    onClose();
  };

  return (
    <div 
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div 
        className="bg-white rounded-xl shadow-2xl max-w-md w-full p-6 animate-in fade-in zoom-in"
        onClick={(e) => e.stopPropagation()}
      >
        <h3 id="modal-title" className="text-2xl font-semibold text-gray-900 mb-2">
          Application Confirmation
        </h3>
        <p className="text-gray-600 mb-6">
          Have you submitted the application form on the company's career page?
        </p>
        
        {error && (
          <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
            {error}
          </div>
        )}

        <div className="flex space-x-3">
          <button
            onClick={handleYes}
            disabled={loading}
            className="flex-1 btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
            aria-label="Yes, I have applied"
          >
            {loading ? (
              <span className="flex items-center justify-center">
                <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Submitting...
              </span>
            ) : (
              'Yes, I have applied'
            )}
          </button>
          <button
            onClick={handleNo}
            disabled={loading}
            className="flex-1 btn-secondary disabled:opacity-50 disabled:cursor-not-allowed"
            aria-label="No, not yet"
          >
            No, not yet
          </button>
        </div>
      </div>
    </div>
  );
};

export default ApplyModal;
