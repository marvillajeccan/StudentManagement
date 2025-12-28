'use client';

import { useState, useEffect } from 'react';
import { 
  Users, 
  FileCheck, 
  UserPlus, 
  Search, 
  Filter, 
  Download,
  Eye,
  Edit,
  Trash2,
  CheckCircle,
  XCircle,
  Clock,
  AlertCircle,
  ChevronLeft,
  ChevronRight,
  Upload,
  Mail,
  Phone,
  User as UserIcon,
  BarChart3,
  FileText,
  Settings
} from 'lucide-react';

// ========== TYPES ==========
interface Scholar {
  id: string;
  name: string;
  email: string;
  studentId: string;
  program: string;
  yearLevel: '1st' | '2nd' | '3rd' | '4th';
  status: 'Active' | 'Inactive' | 'Graduated';
  phone: string;
  address: string;
  enrollmentDate: string;
}

interface Requirement {
  id: string;
  scholarId: string;
  scholarName: string;
  studentId: string;
  type: string;
  fileName: string;
  submittedDate: string;
  status: 'Pending' | 'Submitted' | 'Approved' | 'Rejected';
  notes?: string;
}

// ========== MAIN COMPONENT ==========
export default function ScholarManagementSystem() {
  // ========== STATE MANAGEMENT ==========
  const [scholars, setScholars] = useState<Scholar[]>([
    {
      id: '1',
      name: 'Juan Dela Cruz',
      email: 'juan.delacruz@example.com',
      studentId: '2023-001',
      program: 'BS Information Technology',
      yearLevel: '3rd',
      status: 'Active',
      phone: '+63 912 345 6789',
      address: 'Brgy. Central, Matnog, Sorsogon',
      enrollmentDate: '2023-06-15'
    },
    {
      id: '2',
      name: 'Maria Santos',
      email: 'maria.santos@example.com',
      studentId: '2023-002',
      program: 'BS Computer Science',
      yearLevel: '2nd',
      status: 'Active',
      phone: '+63 917 890 1234',
      address: 'Brgy. Bonifacio, Matnog, Sorsogon',
      enrollmentDate: '2023-06-20'
    },
    {
      id: '3',
      name: 'Pedro Reyes',
      email: 'pedro.reyes@example.com',
      studentId: '2023-003',
      program: 'BS Education',
      yearLevel: '4th',
      status: 'Active',
      phone: '+63 918 567 8901',
      address: 'Brgy. Rizal, Matnog, Sorsogon',
      enrollmentDate: '2023-06-25'
    }
  ]);

  const [requirements, setRequirements] = useState<Requirement[]>([
    {
      id: 'req1',
      scholarId: '1',
      scholarName: 'Juan Dela Cruz',
      studentId: '2023-001',
      type: 'Report Card',
      fileName: 'report_card_sem1.pdf',
      submittedDate: '2024-01-15',
      status: 'Pending'
    },
    {
      id: 'req2',
      scholarId: '1',
      scholarName: 'Juan Dela Cruz',
      studentId: '2023-001',
      type: '2x2 Photo',
      fileName: 'photo_juan.jpg',
      submittedDate: '2024-01-15',
      status: 'Approved'
    },
    {
      id: 'req3',
      scholarId: '2',
      scholarName: 'Maria Santos',
      studentId: '2023-002',
      type: 'Biodata',
      fileName: 'biodata_maria.pdf',
      submittedDate: '2024-01-10',
      status: 'Rejected',
      notes: 'Incomplete information'
    }
  ]);

  const [activeTab, setActiveTab] = useState<'scholars' | 'requirements' | 'add'>('scholars');
  const [showAddForm, setShowAddForm] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedRequirement, setSelectedRequirement] = useState<Requirement | null>(null);
  const itemsPerPage = 5;

  // ========== FORM STATE ==========
  const [newScholar, setNewScholar] = useState({
    name: '',
    email: '',
    studentId: '',
    program: 'BS Information Technology',
    yearLevel: '1st' as '1st',
    phone: '',
    address: ''
  });

  const [newRequirements, setNewRequirements] = useState([
    { name: '2x2 Photo', file: null as File | null, uploaded: false },
    { name: 'Report Card', file: null as File | null, uploaded: false },
    { name: 'Biodata', file: null as File | null, uploaded: false },
    { name: 'Certificate of Enrollment', file: null as File | null, uploaded: false }
  ]);

  // ========== FILTERED DATA ==========
  const filteredScholars = scholars.filter(scholar =>
    scholar.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    scholar.studentId.toLowerCase().includes(searchQuery.toLowerCase()) ||
    scholar.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredRequirements = requirements.filter(req =>
    req.scholarName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    req.studentId.toLowerCase().includes(searchQuery.toLowerCase()) ||
    req.type.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const totalPages = Math.ceil(
    (activeTab === 'scholars' ? filteredScholars.length : filteredRequirements.length) / itemsPerPage
  );

  // ========== FEATURE 1: ADD STUDENT SCHOLAR ==========
  const handleAddScholar = () => {
    if (!newScholar.name || !newScholar.email || !newScholar.studentId) {
      alert('Please fill in all required fields');
      return;
    }

    const scholar: Scholar = {
      id: Date.now().toString(),
      ...newScholar,
      status: 'Active',
      enrollmentDate: new Date().toISOString().split('T')[0]
    };

    setScholars([...scholars, scholar]);

    // Add default requirements for new scholar
    const scholarRequirements: Requirement[] = newRequirements.map(req => ({
      id: `req${Date.now()}_${req.name}`,
      scholarId: scholar.id,
      scholarName: scholar.name,
      studentId: scholar.studentId,
      type: req.name,
      fileName: req.file ? req.file.name : 'Not uploaded',
      submittedDate: new Date().toISOString().split('T')[0],
      status: req.file ? 'Submitted' : 'Pending'
    }));

    setRequirements([...requirements, ...scholarRequirements]);

    // Reset form
    setNewScholar({
      name: '',
      email: '',
      studentId: '',
      program: 'BS Information Technology',
      yearLevel: '1st',
      phone: '',
      address: ''
    });
    setNewRequirements(newRequirements.map(req => ({ ...req, file: null, uploaded: false })));
    setShowAddForm(false);
    setActiveTab('scholars');
    alert('Scholar added successfully!');
  };

  const handleFileUpload = (index: number, file: File) => {
    const updated = [...newRequirements];
    updated[index] = { ...updated[index], file, uploaded: true };
    setNewRequirements(updated);
  };

  // ========== FEATURE 2: MANAGE STUDENT ==========
  const handleEditScholar = (scholar: Scholar) => {
    const newName = prompt('Enter new name:', scholar.name);
    const newEmail = prompt('Enter new email:', scholar.email);
    
    if (newName && newEmail) {
      setScholars(scholars.map(s => 
        s.id === scholar.id 
          ? { ...s, name: newName, email: newEmail }
          : s
      ));
      alert('Scholar updated successfully!');
    }
  };

  const handleDeleteScholar = (id: string) => {
    if (confirm('Are you sure you want to delete this scholar?')) {
      setScholars(scholars.filter(s => s.id !== id));
      setRequirements(requirements.filter(req => req.scholarId !== id));
      alert('Scholar deleted successfully!');
    }
  };

  // ========== FEATURE 3: ACCEPT/REJECT REQUIREMENTS ==========
  const handleApproveRequirement = (id: string) => {
    if (confirm('Approve this requirement?')) {
      setRequirements(requirements.map(req =>
        req.id === id ? { ...req, status: 'Approved' } : req
      ));
      alert('Requirement approved!');
    }
  };

  const handleRejectRequirement = (id: string) => {
    const reason = prompt('Enter reason for rejection:');
    if (reason) {
      setRequirements(requirements.map(req =>
        req.id === id ? { ...req, status: 'Rejected', notes: reason } : req
      ));
      alert('Requirement rejected!');
    }
  };

  // ========== HELPER FUNCTIONS ==========
  const getStatusBadge = (status: string) => {
    const styles = {
      Active: 'bg-green-100 text-green-800',
      Inactive: 'bg-gray-100 text-gray-800',
      Graduated: 'bg-blue-100 text-blue-800',
      Approved: 'bg-green-100 text-green-800',
      Rejected: 'bg-red-100 text-red-800',
      Pending: 'bg-yellow-100 text-yellow-800',
      Submitted: 'bg-blue-100 text-blue-800'
    };

    return (
      <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${styles[status as keyof typeof styles]}`}>
        {status}
      </span>
    );
  };

  const getStats = () => {
    return {
      totalScholars: scholars.length,
      activeScholars: scholars.filter(s => s.status === 'Active').length,
      pendingRequirements: requirements.filter(r => r.status === 'Pending').length,
      approvedRequirements: requirements.filter(r => r.status === 'Approved').length
    };
  };

  const stats = getStats();

  // ========== RENDER FUNCTIONS ==========
  const renderAddScholarForm = () => (
    <div className="card mb-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-blue-100 rounded-lg">
            <UserPlus className="h-6 w-6 text-blue-600" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-gray-800">Add New Scholar</h2>
            <p className="text-gray-500">Register a new scholar to the system</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Full Name *
            </label>
            <input
              type="text"
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              value={newScholar.name}
              onChange={(e) => setNewScholar({ ...newScholar, name: e.target.value })}
              placeholder="Enter scholar's full name"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email Address *
            </label>
            <input
              type="email"
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              value={newScholar.email}
              onChange={(e) => setNewScholar({ ...newScholar, email: e.target.value })}
              placeholder="scholar@example.com"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Student ID *
            </label>
            <input
              type="text"
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              value={newScholar.studentId}
              onChange={(e) => setNewScholar({ ...newScholar, studentId: e.target.value })}
              placeholder="e.g., 2024-001"
            />
          </div>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Program *
            </label>
            <select
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              value={newScholar.program}
              onChange={(e) => setNewScholar({ ...newScholar, program: e.target.value })}
            >
              <option>BS Information Technology</option>
              <option>BS Computer Science</option>
              <option>BS Education</option>
              <option>BS Engineering</option>
              <option>BS Business Administration</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Year Level *
            </label>
            <select
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              value={newScholar.yearLevel}
              onChange={(e) => setNewScholar({ ...newScholar, yearLevel: e.target.value as any })}
            >
              <option>1st</option>
              <option>2nd</option>
              <option>3rd</option>
              <option>4th</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Phone Number
            </label>
            <input
              type="tel"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              value={newScholar.phone}
              onChange={(e) => setNewScholar({ ...newScholar, phone: e.target.value })}
              placeholder="+63 912 345 6789"
            />
          </div>
        </div>
      </div>

      <div className="mt-6">
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Address
        </label>
        <textarea
          rows={2}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
          value={newScholar.address}
          onChange={(e) => setNewScholar({ ...newScholar, address: e.target.value })}
          placeholder="Enter complete address"
        />
      </div>

      <div className="mt-8">
        <h3 className="font-semibold text-gray-700 mb-4">Required Documents</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {newRequirements.map((req, index) => (
            <div key={req.name} className="border border-gray-200 rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="font-medium text-gray-700">{req.name}</span>
                {req.uploaded && (
                  <span className="text-sm text-green-600">✓ Uploaded</span>
                )}
              </div>
              <label className="block cursor-pointer">
                <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-dashed border-gray-300 rounded-lg hover:border-blue-500">
                  <div className="space-y-1 text-center">
                    <Upload className="mx-auto h-8 w-8 text-gray-400" />
                    <div className="text-sm text-gray-600">
                      <span className="font-medium text-blue-600">Click to upload</span>
                    </div>
                    <p className="text-xs text-gray-500">PDF, JPG, PNG up to 5MB</p>
                  </div>
                  <input
                    type="file"
                    className="sr-only"
                    onChange={(e) => {
                      if (e.target.files?.[0]) {
                        handleFileUpload(index, e.target.files[0]);
                      }
                    }}
                  />
                </div>
              </label>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-8 flex justify-end space-x-4">
        <button
          onClick={() => {
            setShowAddForm(false);
            setActiveTab('scholars');
          }}
          className="px-6 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
        >
          Cancel
        </button>
        <button
          onClick={handleAddScholar}
          className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium"
        >
          Add Scholar
        </button>
      </div>
    </div>
  );

  const renderScholarsTable = () => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const currentScholars = filteredScholars.slice(startIndex, endIndex);

    return (
      <div className="card">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl font-bold text-gray-800">Manage Scholars</h2>
            <p className="text-gray-500">{filteredScholars.length} total scholars</p>
          </div>
          <div className="flex space-x-2">
            <button className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50">
              Export CSV
            </button>
            <button 
              onClick={() => {
                setActiveTab('add');
                setShowAddForm(true);
              }}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium"
            >
              Add New Scholar
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 text-gray-600 font-medium">Scholar</th>
                <th className="text-left py-3 px-4 text-gray-600 font-medium">Student ID</th>
                <th className="text-left py-3 px-4 text-gray-600 font-medium">Program</th>
                <th className="text-left py-3 px-4 text-gray-600 font-medium">Year Level</th>
                <th className="text-left py-3 px-4 text-gray-600 font-medium">Status</th>
                <th className="text-left py-3 px-4 text-gray-600 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {currentScholars.map((scholar) => (
                <tr key={scholar.id} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-4 px-4">
                    <div className="flex items-center space-x-3">
                      <div className="h-10 w-10 bg-blue-100 rounded-full flex items-center justify-center">
                        <UserIcon className="h-5 w-5 text-blue-600" />
                      </div>
                      <div>
                        <p className="font-medium text-gray-800">{scholar.name}</p>
                        <div className="flex items-center space-x-2 text-sm text-gray-500">
                          <Mail className="h-3 w-3" />
                          <span>{scholar.email}</span>
                        </div>
                        {scholar.phone && (
                          <div className="flex items-center space-x-2 text-sm text-gray-500">
                            <Phone className="h-3 w-3" />
                            <span>{scholar.phone}</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <span className="font-mono text-gray-700">{scholar.studentId}</span>
                  </td>
                  <td className="py-4 px-4">
                    <span className="text-gray-700">{scholar.program}</span>
                  </td>
                  <td className="py-4 px-4">
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800">
                      {scholar.yearLevel} Year
                    </span>
                  </td>
                  <td className="py-4 px-4">
                    {getStatusBadge(scholar.status)}
                  </td>
                  <td className="py-4 px-4">
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => handleEditScholar(scholar)}
                        className="p-2 hover:bg-blue-50 rounded-lg text-blue-600"
                        title="Edit Scholar"
                      >
                        <Edit className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => handleDeleteScholar(scholar.id)}
                        className="p-2 hover:bg-red-50 rounded-lg text-red-600"
                        title="Delete Scholar"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-between mt-6">
          <div className="text-sm text-gray-500">
            Showing {startIndex + 1} to {Math.min(endIndex, filteredScholars.length)} of {filteredScholars.length} scholars
          </div>
          <div className="flex items-center space-x-2">
            <button
              onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
              disabled={currentPage === 1}
              className="p-2 rounded-lg border border-gray-300 disabled:opacity-50"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <button
                key={page}
                onClick={() => setCurrentPage(page)}
                className={`px-3 py-1 rounded-lg ${
                  currentPage === page
                    ? 'bg-blue-600 text-white'
                    : 'border border-gray-300 text-gray-700 hover:bg-gray-50'
                }`}
              >
                {page}
              </button>
            ))}
            <button
              onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
              disabled={currentPage === totalPages}
              className="p-2 rounded-lg border border-gray-300 disabled:opacity-50"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    );
  };

  const renderRequirementsTable = () => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const currentReqs = filteredRequirements.slice(startIndex, endIndex);

    return (
      <div className="card">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl font-bold text-gray-800">Requirements Management</h2>
            <p className="text-gray-500">Review and manage scholar submissions</p>
          </div>
          <div className="flex space-x-2">
            <button className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50">
              <Filter className="h-4 w-4 inline mr-2" />
              Filter
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 text-gray-600 font-medium">Scholar</th>
                <th className="text-left py-3 px-4 text-gray-600 font-medium">Requirement</th>
                <th className="text-left py-3 px-4 text-gray-600 font-medium">Submitted Date</th>
                <th className="text-left py-3 px-4 text-gray-600 font-medium">Status</th>
                <th className="text-left py-3 px-4 text-gray-600 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {currentReqs.map((req) => (
                <tr key={req.id} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-4 px-4">
                    <div>
                      <p className="font-medium text-gray-800">{req.scholarName}</p>
                      <p className="text-sm text-gray-500">ID: {req.studentId}</p>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <div className="flex items-center space-x-2">
                      {req.status === 'Approved' && <CheckCircle className="h-5 w-5 text-green-500" />}
                      {req.status === 'Rejected' && <XCircle className="h-5 w-5 text-red-500" />}
                      {req.status === 'Pending' && <Clock className="h-5 w-5 text-yellow-500" />}
                      {req.status === 'Submitted' && <AlertCircle className="h-5 w-5 text-blue-500" />}
                      <div>
                        <p className="font-medium text-gray-800">{req.type}</p>
                        <p className="text-sm text-gray-500">{req.fileName}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <span className="text-gray-700">{req.submittedDate}</span>
                  </td>
                  <td className="py-4 px-4">
                    {getStatusBadge(req.status)}
                  </td>
                  <td className="py-4 px-4">
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => setSelectedRequirement(req)}
                        className="p-2 hover:bg-gray-100 rounded-lg text-gray-600"
                        title="View Details"
                      >
                        <Eye className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => handleApproveRequirement(req.id)}
                        className="p-2 hover:bg-green-50 rounded-lg text-green-600"
                        title="Approve"
                      >
                        <CheckCircle className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => handleRejectRequirement(req.id)}
                        className="p-2 hover:bg-red-50 rounded-lg text-red-600"
                        title="Reject"
                      >
                        <XCircle className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-between mt-6">
          <div className="text-sm text-gray-500">
            Showing {startIndex + 1} to {Math.min(endIndex, filteredRequirements.length)} of {filteredRequirements.length} requirements
          </div>
          <div className="flex items-center space-x-2">
            <button
              onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
              disabled={currentPage === 1}
              className="p-2 rounded-lg border border-gray-300 disabled:opacity-50"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <button
                key={page}
                onClick={() => setCurrentPage(page)}
                className={`px-3 py-1 rounded-lg ${
                  currentPage === page
                    ? 'bg-blue-600 text-white'
                    : 'border border-gray-300 text-gray-700 hover:bg-gray-50'
                }`}
              >
                {page}
              </button>
            ))}
            <button
              onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
              disabled={currentPage === totalPages}
              className="p-2 rounded-lg border border-gray-300 disabled:opacity-50"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    );
  };

  // ========== MAIN RENDER ==========
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <h1 className="text-2xl font-bold text-gray-800">
              LGU Matnog Scholar Management System
            </h1>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <input
                type="text"
                placeholder="Search..."
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg w-64 focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <div className="text-right">
              <p className="font-medium">Administrator</p>
              <p className="text-sm text-gray-500">LGU Matnog Staff</p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="p-6">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow p-6 border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500">Total Scholars</p>
                <p className="text-3xl font-bold text-gray-800">{stats.totalScholars}</p>
              </div>
              <div className="p-3 bg-blue-100 rounded-lg">
                <Users className="h-6 w-6 text-blue-600" />
              </div>
            </div>
          </div>
          <div className="bg-white rounded-xl shadow p-6 border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500">Active Scholars</p>
                <p className="text-3xl font-bold text-green-600">{stats.activeScholars}</p>
              </div>
              <div className="p-3 bg-green-100 rounded-lg">
                <UserIcon className="h-6 w-6 text-green-600" />
              </div>
            </div>
          </div>
          <div className="bg-white rounded-xl shadow p-6 border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500">Pending Requirements</p>
                <p className="text-3xl font-bold text-yellow-600">{stats.pendingRequirements}</p>
              </div>
              <div className="p-3 bg-yellow-100 rounded-lg">
                <Clock className="h-6 w-6 text-yellow-600" />
              </div>
            </div>
          </div>
          <div className="bg-white rounded-xl shadow p-6 border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500">Approved Requirements</p>
                <p className="text-3xl font-bold text-green-600">{stats.approvedRequirements}</p>
              </div>
              <div className="p-3 bg-green-100 rounded-lg">
                <CheckCircle className="h-6 w-6 text-green-600" />
              </div>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex space-x-2 mb-6">
          <button
            onClick={() => {
              setActiveTab('scholars');
              setCurrentPage(1);
            }}
            className={`px-4 py-2 rounded-lg font-medium ${
              activeTab === 'scholars'
                ? 'bg-blue-600 text-white'
                : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
            }`}
          >
            <Users className="h-4 w-4 inline mr-2" />
            Manage Scholars
          </button>
          <button
            onClick={() => {
              setActiveTab('requirements');
              setCurrentPage(1);
            }}
            className={`px-4 py-2 rounded-lg font-medium ${
              activeTab === 'requirements'
                ? 'bg-blue-600 text-white'
                : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
            }`}
          >
            <FileCheck className="h-4 w-4 inline mr-2" />
            Requirements Review
          </button>
          <button
            onClick={() => {
              setActiveTab('add');
              setShowAddForm(true);
            }}
            className={`px-4 py-2 rounded-lg font-medium ${
              activeTab === 'add'
                ? 'bg-blue-600 text-white'
                : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
            }`}
          >
            <UserPlus className="h-4 w-4 inline mr-2" />
            Add New Scholar
          </button>
        </div>

        {/* Main Content Area */}
        {activeTab === 'add' && showAddForm && renderAddScholarForm()}
        {activeTab === 'scholars' && renderScholarsTable()}
        {activeTab === 'requirements' && renderRequirementsTable()}

        {/* Requirement Detail Modal */}
        {selectedRequirement && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-xl w-full max-w-md">
              <div className="p-6 border-b border-gray-200">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-bold text-gray-800">Requirement Details</h3>
                  <button
                    onClick={() => setSelectedRequirement(null)}
                    className="p-2 hover:bg-gray-100 rounded-lg"
                  >
                    <XCircle className="h-5 w-5 text-gray-500" />
                  </button>
                </div>
              </div>
              <div className="p-6">
                <div className="space-y-4">
                  <div>
                    <label className="text-sm text-gray-500">Scholar</label>
                    <p className="font-medium">{selectedRequirement.scholarName}</p>
                  </div>
                  <div>
                    <label className="text-sm text-gray-500">Requirement Type</label>
                    <p className="font-medium">{selectedRequirement.type}</p>
                  </div>
                  <div>
                    <label className="text-sm text-gray-500">File Name</label>
                    <p className="font-medium">{selectedRequirement.fileName}</p>
                  </div>
                  <div>
                    <label className="text-sm text-gray-500">Status</label>
                    <div className="mt-1