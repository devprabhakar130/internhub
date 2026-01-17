// Utility to track pending applications (when user is redirected to career page)

const PENDING_APPLICATIONS_KEY = 'internhub_pending_applications';

export const addPendingApplication = (internshipId) => {
  try {
    const pending = getPendingApplications();
    if (!pending.includes(internshipId)) {
      pending.push(internshipId);
      localStorage.setItem(PENDING_APPLICATIONS_KEY, JSON.stringify(pending));
    }
  } catch (error) {
    console.error('Error saving pending application:', error);
  }
};

export const getPendingApplications = () => {
  try {
    const stored = localStorage.getItem(PENDING_APPLICATIONS_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch (error) {
    console.error('Error reading pending applications:', error);
    return [];
  }
};

export const removePendingApplication = (internshipId) => {
  try {
    const pending = getPendingApplications();
    const filtered = pending.filter(id => id !== internshipId);
    localStorage.setItem(PENDING_APPLICATIONS_KEY, JSON.stringify(filtered));
  } catch (error) {
    console.error('Error removing pending application:', error);
  }
};

export const clearPendingApplications = () => {
  try {
    localStorage.removeItem(PENDING_APPLICATIONS_KEY);
  } catch (error) {
    console.error('Error clearing pending applications:', error);
  }
};
