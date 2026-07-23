import React, { createContext, useContext, useState, useEffect } from 'react';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [packages, setPackages] = useState([]);
  const [destinations, setDestinations] = useState([]);
  const [cabs, setCabs] = useState([]);
  const [testimonials, setTestimonials] = useState([]);
  const [enquiries, setEnquiries] = useState([]);

  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState(null); // { message, type: 'success'|'error' }
  const [enquiryModalPackage, setEnquiryModalPackage] = useState(null); // package object or null
  const [isEnquiryModalOpen, setIsEnquiryModalOpen] = useState(false);

  const [adminToken, setAdminToken] = useState(() => localStorage.getItem('srj_admin_token') || '');

  // Filter state
  const [filters, setFilters] = useState({
    category: 'All',
    destination: 'All',
    maxPrice: 35000,
    search: '',
    durationDays: ''
  });

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 4000);
  };

  const openEnquiryModal = (pkg = null) => {
    setEnquiryModalPackage(pkg);
    setIsEnquiryModalOpen(true);
  };

  const closeEnquiryModal = () => {
    setIsEnquiryModalOpen(false);
    setEnquiryModalPackage(null);
  };

  // Fetch initial packages & data
  const loadData = async () => {
    setLoading(true);
    try {
      const [pkgRes, destRes, cabRes, testRes] = await Promise.all([
        fetch('/api/packages'),
        fetch('/api/destinations'),
        fetch('/api/cabs'),
        fetch('/api/testimonials')
      ]);

      const pkgData = await pkgRes.json();
      const destData = await destRes.json();
      const cabData = await cabRes.json();
      const testData = await testRes.json();

      if (pkgData.success) setPackages(pkgData.packages);
      if (destData.success) setDestinations(destData.destinations);
      if (cabData.success) setCabs(cabData.cabs);
      if (testData.success) setTestimonials(testData.testimonials);
    } catch (err) {
      console.error('Error fetching data:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  // Fetch enquiries for admin panel
  const fetchEnquiries = async () => {
    try {
      const res = await fetch('/api/enquiries');
      const data = await res.json();
      if (data.success) setEnquiries(data.enquiries);
    } catch (err) {
      console.error('Error fetching enquiries:', err);
    }
  };

  // Submit Enquiry API
  const submitEnquiry = async (formData) => {
    try {
      const res = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      const data = await res.json();
      if (data.success) {
        showToast(data.message, 'success');
        closeEnquiryModal();
        return true;
      } else {
        showToast(data.message || 'Failed to submit enquiry', 'error');
        return false;
      }
    } catch (err) {
      showToast('Network error while submitting enquiry', 'error');
      return false;
    }
  };

  // Submit Cab Enquiry API
  const submitCabEnquiry = async (formData) => {
    try {
      const res = await fetch('/api/cabs/enquire', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      const data = await res.json();
      if (data.success) {
        showToast(data.message, 'success');
        return true;
      } else {
        showToast(data.message || 'Failed to submit cab booking request', 'error');
        return false;
      }
    } catch (err) {
      showToast('Server connection error', 'error');
      return false;
    }
  };

  // Admin Login
  const loginAdmin = async (password) => {
    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password })
      });
      const data = await res.json();
      if (data.success) {
        setAdminToken(data.token);
        localStorage.setItem('srj_admin_token', data.token);
        showToast('Welcome to SRJ Travels Admin Console', 'success');
        fetchEnquiries();
        return true;
      } else {
        showToast(data.message || 'Invalid passcode', 'error');
        return false;
      }
    } catch (err) {
      showToast('Admin login error', 'error');
      return false;
    }
  };

  const logoutAdmin = () => {
    setAdminToken('');
    localStorage.removeItem('srj_admin_token');
    showToast('Logged out of Admin console', 'success');
  };

  // Admin Package CRUD
  const savePackage = async (packageData, isEdit = false) => {
    try {
      const url = isEdit ? `/api/packages/${packageData.id}` : '/api/packages';
      const method = isEdit ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(packageData)
      });
      const data = await res.json();
      if (data.success) {
        showToast(data.message, 'success');
        loadData();
        return true;
      } else {
        showToast(data.message || 'Error saving package', 'error');
        return false;
      }
    } catch (err) {
      showToast('Failed to save package', 'error');
      return false;
    }
  };

  const deletePackage = async (id) => {
    try {
      const res = await fetch(`/api/packages/${id}`, { method: 'DELETE' });
      const data = await res.json();
      if (data.success) {
        showToast('Package deleted', 'success');
        loadData();
        return true;
      } else {
        showToast(data.message || 'Failed to delete package', 'error');
        return false;
      }
    } catch (err) {
      showToast('Error deleting package', 'error');
      return false;
    }
  };

  const updateEnquiryStatus = async (id, status, notes = '') => {
    try {
      const res = await fetch(`/api/enquiries/${id}/status`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status, notes })
      });
      const data = await res.json();
      if (data.success) {
        showToast('Enquiry status updated', 'success');
        fetchEnquiries();
      }
    } catch (err) {
      showToast('Failed to update enquiry status', 'error');
    }
  };

  return (
    <AppContext.Provider
      value={{
        packages,
        destinations,
        cabs,
        testimonials,
        enquiries,
        loading,
        toast,
        filters,
        setFilters,
        showToast,
        openEnquiryModal,
        closeEnquiryModal,
        isEnquiryModalOpen,
        enquiryModalPackage,
        submitEnquiry,
        submitCabEnquiry,
        adminToken,
        loginAdmin,
        logoutAdmin,
        fetchEnquiries,
        savePackage,
        deletePackage,
        updateEnquiryStatus,
        refreshData: loadData
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);
