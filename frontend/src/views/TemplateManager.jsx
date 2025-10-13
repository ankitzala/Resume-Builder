import React, { useState, useEffect, Suspense } from "react";
import {
  Card,
  Container,
  Row,
  Col,
  Button,
  Badge,
  Modal,
  Form,
  Alert,
  Tab,
  Tabs
} from "react-bootstrap";
import api from "../api";

// Sample resume data for live preview
const SAMPLE_RESUME_DATA = {
  personalDetails: {
    firstName: 'John',
    lastName: 'Doe',
    email: 'john.doe@example.com',
    phone: '+1 (555) 123-4567',
    address: 'San Francisco, CA',
    jobTitle: 'Senior Software Engineer'
  },
  summary: 'Experienced software engineer with 8+ years of expertise in full-stack development, specializing in React, Node.js, and cloud technologies. Proven track record of delivering scalable solutions and leading development teams.',
  experiences: [
    {
      title: 'Senior Software Engineer',
      companyName: 'Tech Innovations Inc.',
      city: 'San Francisco',
      state: 'CA',
      startDate: '2020-01-15',
      endDate: null,
      workSummery: 'Led development of microservices architecture serving 10M+ users. Implemented CI/CD pipelines reducing deployment time by 60%. Mentored team of 5 junior developers.'
    },
    {
      title: 'Software Engineer',
      companyName: 'StartupXYZ',
      city: 'Austin',
      state: 'TX',
      startDate: '2017-06-01',
      endDate: '2019-12-31',
      workSummery: 'Developed RESTful APIs and responsive frontend applications. Collaborated with cross-functional teams to deliver features on time.'
    }
  ],
  educations: [
    {
      degree: 'Bachelor of Science',
      major: 'Computer Science',
      universityName: 'Stanford University',
      startDate: '2013-09-01',
      endDate: '2017-05-30',
      description: 'GPA: 3.8/4.0. Dean\'s List all semesters.'
    }
  ],
  skills: [
    { name: 'React.js', rating: 5 },
    { name: 'Node.js', rating: 5 },
    { name: 'Python', rating: 4 },
    { name: 'PostgreSQL', rating: 4 },
    { name: 'AWS', rating: 4 },
    { name: 'Docker', rating: 5 },
    { name: 'TypeScript', rating: 4 },
    { name: 'GraphQL', rating: 3 }
  ]
};

// ==================================================================================
// LIVE TEMPLATE PREVIEW COMPONENT
// ==================================================================================
const LiveTemplatePreview = ({ templatePath, componentName }) => {
  const [TemplateComponent, setTemplateComponent] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadTemplate = async () => {
      try {
        setLoading(true);
        setError(null);

        // Dynamically import the template
        // This requires templates to be in src/templates/ directory
        const module = await import(`../templates/${componentName}.jsx`);
        const Component = module.default || module[componentName];
        
        if (!Component) {
          throw new Error(`Component "${componentName}" not found in template file`);
        }

        setTemplateComponent(() => Component);
      } catch (err) {
        console.error('Error loading template:', err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    if (componentName) {
      loadTemplate();
    }
  }, [componentName, templatePath]);

  if (loading) {
    return (
      <div className="text-center py-5">
        <div className="spinner-border text-primary mb-3"></div>
        <p>Loading live template preview...</p>
      </div>
    );
  }

  if (error) {
    return (
      <Alert variant="warning">
        <i className="fas fa-exclamation-triangle me-2"></i>
        <strong>Cannot Load Live Preview:</strong>
        <p className="mb-0 mt-2">{error}</p>
        <p className="mb-0 mt-2 small">
          Note: Templates must be placed in <code>src/templates/</code> directory to show live preview.
        </p>
      </Alert>
    );
  }

  if (!TemplateComponent) {
    return (
      <Alert variant="info">
        <i className="fas fa-info-circle me-2"></i>
        No live preview available for this template.
      </Alert>
    );
  }

  return (
    <div style={{ transform: 'scale(0.8)', transformOrigin: 'top center' }}>
      <Suspense fallback={<div className="text-center py-5"><div className="spinner-border text-primary" /></div>}>
        <TemplateComponent resumeData={SAMPLE_RESUME_DATA} />
      </Suspense>
    </div>
  );
};

// ==================================================================================
// TEMPLATE MANAGER COMPONENT
// ==================================================================================
function TemplateManager() {
  const [templates, setTemplates] = useState([]);
  const [stats, setStats] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [showPreviewModal, setShowPreviewModal] = useState(false);
  const [selectedTemplate, setSelectedTemplate] = useState(null);
  const [templateCode, setTemplateCode] = useState('');
  const [loadingPreview, setLoadingPreview] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [success, setSuccess] = useState('');

  const [formData, setFormData] = useState({
    name: '',
    description: '',
    category: 'professional',
    templateFile: null,
    templateFileName: '',
    previewFile: null,
    previewPreview: null
  });

  useEffect(() => {
    fetchTemplates();
    fetchStats();
  }, []);

  const fetchTemplates = async () => {
    try {
      setLoading(true);
      const { data } = await api.get('/admin/templates');
      console.log('Templates loaded:', data.templates);
      setTemplates(data.templates || []);
      setError(null);
    } catch (err) {
      console.error('Error fetching templates:', err);
      setError('Failed to load templates');
      setTemplates([]);
    } finally {
      setLoading(false);
    }
  };

  const fetchStats = async () => {
    try {
      const { data } = await api.get('/admin/templates/stats');
      setStats(data.stats || {});
    } catch (err) {
      console.error('Error fetching template stats:', err);
    }
  };

  const handlePreview = async (template) => {
    console.log('Opening preview for:', template);
    setSelectedTemplate(template);
    setShowPreviewModal(true);
    setLoadingPreview(true);
    setTemplateCode('');

    try {
      const { data } = await api.get(`/admin/templates/${template.id}/preview`);
      console.log('Preview data:', data);
      
      if (data.success && data.code) {
        setTemplateCode(data.code);
        console.log('Template code loaded, length:', data.code.length);
      }
    } catch (err) {
      console.error('Error loading template code:', err);
    } finally {
      setLoadingPreview(false);
    }
  };

  const handleDelete = async (templateId, templateName) => {
    if (!window.confirm(`Are you sure you want to delete "${templateName}"? This action cannot be undone.`)) return;

    try {
      const { data } = await api.delete(`/admin/templates/${templateId}`);
      if (data.success) {
        setSuccess(`Template "${templateName}" deleted successfully`);
        fetchTemplates();
        setTimeout(() => setSuccess(''), 3000);
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to delete template');
    }
  };

  const handleToggleActive = async (templateId) => {
    try {
      const { data } = await api.put(`/admin/templates/${templateId}/toggle`);
      if (data.success) {
        setSuccess(`Template ${data.template.isActive ? 'activated' : 'deactivated'} successfully`);
        fetchTemplates();
        setTimeout(() => setSuccess(''), 3000);
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to toggle template status');
    }
  };

  const handleSetDefault = async (templateId) => {
    if (!window.confirm('Set this template as default?')) return;
    try {
      const { data } = await api.put(`/admin/templates/${templateId}/set-default`);
      if (data.success) {
        setSuccess('Default template updated successfully');
        fetchTemplates();
        setTimeout(() => setSuccess(''), 3000);
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to set default template');
    }
  };

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleTemplateFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const validExtensions = ['.jsx', '.js'];
      const fileExtension = file.name.substring(file.name.lastIndexOf('.')).toLowerCase();
      
      if (!validExtensions.includes(fileExtension)) {
        setError('Please upload a valid JSX or JS file');
        return;
      }

      if (file.size > 1 * 1024 * 1024) {
        setError('File size must be less than 1MB');
        return;
      }

      setFormData(prev => ({
        ...prev,
        templateFile: file,
        templateFileName: file.name
      }));
      setError(null);
    }
  };

  const handlePreviewFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (!file.type.startsWith('image/')) {
        setError('Please upload a valid image file');
        return;
      }

      if (file.size > 5 * 1024 * 1024) {
        setError('Image size must be less than 5MB');
        return;
      }

      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData(prev => ({
          ...prev,
          previewFile: file,
          previewPreview: reader.result
        }));
      };
      reader.readAsDataURL(file);
      setError(null);
    }
  };

  const handleUploadSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.name.trim() || !formData.description.trim()) {
      setError('Name and description are required');
      return;
    }

    if (!formData.templateFile) {
      setError('Please upload a template JSX file');
      return;
    }

    if (!formData.previewFile) {
      setError('Please upload a preview image');
      return;
    }

    setUploading(true);
    setError(null);

    try {
      const uploadData = new FormData();
      uploadData.append('name', formData.name.trim());
      uploadData.append('description', formData.description.trim());
      uploadData.append('category', formData.category);
      uploadData.append('template', formData.templateFile);
      uploadData.append('preview', formData.previewFile);

      const { data } = await api.post('/admin/templates/upload', uploadData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });

      if (data.success) {
        setSuccess('Template uploaded successfully!');
        setShowUploadModal(false);
        setFormData({
          name: '',
          description: '',
          category: 'professional',
          templateFile: null,
          templateFileName: '',
          previewFile: null,
          previewPreview: null
        });
        fetchTemplates();
        setTimeout(() => setSuccess(''), 3000);
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to upload template');
    } finally {
      setUploading(false);
    }
  };

  const closeUploadModal = () => {
    setShowUploadModal(false);
    setFormData({
      name: '',
      description: '',
      category: 'professional',
      templateFile: null,
      templateFileName: '',
      previewFile: null,
      previewPreview: null
    });
    setError(null);
  };

  const removeTemplateFile = () => {
    setFormData(prev => ({ ...prev, templateFile: null, templateFileName: '' }));
  };

  const removePreviewImage = () => {
    setFormData(prev => ({ ...prev, previewFile: null, previewPreview: null }));
  };

  // Extract component name from filename (e.g., "ModernTemplate.jsx" -> "ModernTemplate")
  const getComponentName = (componentPath) => {
    if (!componentPath) return null;
    const filename = componentPath.split('/').pop();
    return filename.replace(/\.(jsx|js)$/, '');
  };

  return (
    <Container fluid>
      {/* Success/Error Messages */}
      {success && (
        <Alert variant="success" dismissible onClose={() => setSuccess('')} className="mb-3">
          <i className="fas fa-check-circle me-2"></i>{success}
        </Alert>
      )}

      {error && (
        <Alert variant="danger" dismissible onClose={() => setError(null)} className="mb-3">
          <i className="fas fa-exclamation-triangle me-2"></i>{error}
        </Alert>
      )}

      {/* Header Stats - Same as before */}
      <Row className="mb-4">
        <Col md="4">
          <Card>
            <Card.Body className="text-center">
              <h3 className="text-primary">{stats.totalTemplates || 0}</h3>
              <p className="text-muted mb-0">Available Templates</p>
            </Card.Body>
          </Card>
        </Col>
        <Col md="4">
          <Card>
            <Card.Body className="text-center">
              <h3 className="text-success">{stats.activeTemplates || 0}</h3>
              <p className="text-muted mb-0">Active Templates</p>
            </Card.Body>
          </Card>
        </Col>
        <Col md="4">
          <Card>
            <Card.Body className="text-center">
              <Button 
                variant="primary" 
                onClick={() => setShowUploadModal(true)}
                className="w-100"
              >
                <i className="fas fa-plus me-2"></i>
                Upload New Template
              </Button>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Template List - Same as before */}
      <Row>
        <Col md="12">
          <Card>
            <Card.Header>
              <Card.Title as="h4">Resume Templates</Card.Title>
              <p className="card-category mb-0">Manage available resume templates</p>
            </Card.Header>
            <Card.Body>
              {loading ? (
                <div className="text-center py-5">
                  <div className="spinner-border text-primary" />
                  <p className="mt-2">Loading templates...</p>
                </div>
              ) : templates.length === 0 ? (
                <div className="text-center py-5">
                  <i className="fas fa-inbox fa-3x text-muted mb-3"></i>
                  <p className="text-muted">No templates found. Upload your first template!</p>
                </div>
              ) : (
                <Row>
                  {templates.map((template) => (
                    <Col md="4" key={template.id} className="mb-4">
                      <Card className="h-100 shadow-sm">
                        <div 
                          className="template-preview bg-light d-flex align-items-center justify-content-center position-relative"
                          style={{ height: '200px', cursor: 'pointer', borderBottom: '1px solid #dee2e6' }}
                          onClick={() => handlePreview(template)}
                        >
                          {template.previewUrl || template.preview ? (
                            <img 
                              src={template.previewUrl || template.preview} 
                              alt={template.name}
                              style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }}
                            />
                          ) : (
                            <div className="text-center">
                              <i className="fas fa-file-code fa-3x text-muted mb-2"></i>
                              <p className="text-muted mb-0">Click to Preview</p>
                            </div>
                          )}
                        </div>
                        <Card.Body>
                          <div className="d-flex justify-content-between align-items-start mb-2">
                            <h5 className="mb-0">{template.name}</h5>
                            <div>
                              {template.isDefault && <Badge bg="primary" className="me-1">Default</Badge>}
                              <Badge bg={template.isActive ? 'success' : 'secondary'}>
                                {template.isActive ? 'Active' : 'Inactive'}
                              </Badge>
                            </div>
                          </div>
                          <p className="text-muted small mb-2">{template.description || 'No description'}</p>
                          <div className="d-flex justify-content-between align-items-center mb-3">
                            <small className="text-muted">
                              <i className="fas fa-users me-1"></i>
                              {template.usageCount || 0} uses
                            </small>
                            <Badge bg="info">{template.category}</Badge>
                          </div>
                          <div className="d-grid gap-2">
                            <Button variant="outline-primary" size="sm" onClick={() => handlePreview(template)}>
                              <i className="fas fa-eye me-1"></i>Preview Template
                            </Button>
                            <div className="btn-group">
                              <Button 
                                variant={template.isActive ? 'outline-warning' : 'outline-success'}
                                size="sm"
                                onClick={() => handleToggleActive(template.id)}
                              >
                                {template.isActive ? 'Deactivate' : 'Activate'}
                              </Button>
                              {!template.isDefault && (
                                <Button 
                                  variant="outline-primary" 
                                  size="sm"
                                  onClick={() => handleSetDefault(template.id)}
                                >
                                  Set Default
                                </Button>
                              )}
                            </div>
                            <Button 
                              variant="outline-danger" 
                              size="sm"
                              onClick={() => handleDelete(template.id, template.name)}
                              disabled={template.isDefault}
                            >
                              <i className="fas fa-trash me-1"></i>
                              {template.isDefault ? 'Default (Cannot Delete)' : 'Delete Template'}
                            </Button>
                          </div>
                        </Card.Body>
                      </Card>
                    </Col>
                  ))}
                </Row>
              )}
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Upload Modal - Same as before */}
      <Modal show={showUploadModal} onHide={closeUploadModal} size="lg" centered>
        {/* ... Upload modal code stays the same ... */}
      </Modal>

      {/* Preview Modal WITH LIVE RENDERING */}
      <Modal show={showPreviewModal} onHide={() => setShowPreviewModal(false)} size="xl" fullscreen centered>
        <Modal.Header closeButton>
          <Modal.Title><i className="fas fa-eye me-2"></i>{selectedTemplate?.name} - Preview</Modal.Title>
        </Modal.Header>
        <Modal.Body style={{ background: '#f0f0f0', padding: '20px' }}>
          {loadingPreview ? (
            <div className="text-center py-5">
              <div className="spinner-border text-primary mb-3" style={{width: '3rem', height: '3rem'}} />
              <p>Loading template preview...</p>
            </div>
          ) : (
            <Tabs defaultActiveKey="live" className="mb-3">
              {/* LIVE PREVIEW TAB */}
              <Tab eventKey="live" title={<><i className="fas fa-play-circle me-2"></i>Live Preview</>}>
                <div style={{ 
                  background: 'white', 
                  padding: '20px', 
                  minHeight: '600px', 
                  borderRadius: '8px',
                  boxShadow: '0 2px 8px rgba(0,0,0,0.1)', 
                  overflow: 'auto' 
                }}>
                  <LiveTemplatePreview 
                    templatePath={selectedTemplate?.componentPath}
                    componentName={getComponentName(selectedTemplate?.componentPath)}
                  />
                </div>
              </Tab>

              {/* PREVIEW IMAGE TAB */}
              <Tab eventKey="preview" title={<><i className="fas fa-image me-2"></i>Preview Image</>}>
                <div style={{ 
                  background: 'white', 
                  padding: '40px', 
                  minHeight: '600px', 
                  borderRadius: '8px',
                  boxShadow: '0 2px 8px rgba(0,0,0,0.1)', 
                  textAlign: 'center',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  {selectedTemplate?.previewUrl || selectedTemplate?.preview ? (
                    <img 
                      src={selectedTemplate.previewUrl || selectedTemplate.preview}
                      alt={selectedTemplate.name}
                      style={{ 
                        maxWidth: '100%',
                        maxHeight: '100%',
                        objectFit: 'contain',
                        boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
                        borderRadius: '8px'
                      }}
                    />
                  ) : (
                    <div className="text-center py-5">
                      <i className="fas fa-image fa-4x text-muted mb-3"></i>
                      <h5>No Preview Image Available</h5>
                      <p className="text-muted">Upload a preview image when creating the template</p>
                    </div>
                  )}
                </div>
              </Tab>
              
              {/* Template Code Tab */}
              <Tab eventKey="code" title={<><i className="fas fa-code me-2"></i>Template Code</>}>
                <div style={{ background: '#1e1e1e', borderRadius: '8px', overflow: 'hidden' }}>
                  {templateCode ? (
                    <pre style={{ background: '#1e1e1e', color: '#d4d4d4', padding: '20px', margin: 0,
                      maxHeight: '600px', overflow: 'auto', fontSize: '14px', lineHeight: '1.5' }}>
                      <code>{templateCode}</code>
                    </pre>
                  ) : (
                    <div className="text-center py-5" style={{background: 'white', borderRadius: '8px'}}>
                      <i className="fas fa-file-code fa-4x text-muted mb-3"></i>
                      <h5>No Template Code</h5>
                      <p className="text-muted">Template code could not be loaded</p>
                    </div>
                  )}
                </div>
              </Tab>
              
              {/* Template Info Tab */}
              <Tab eventKey="info" title={<><i className="fas fa-info-circle me-2"></i>Info</>}>
                <Card>
                  <Card.Body>
                    <h4 className="mb-3">{selectedTemplate?.name}</h4>
                    <p className="text-muted lead">{selectedTemplate?.description}</p>
                    <hr/>
                    <Row className="mb-3">
                      <Col md="6">
                        <strong><i className="fas fa-tag me-2"></i>Category:</strong>
                        <Badge bg="info" className="ms-2">{selectedTemplate?.category}</Badge>
                      </Col>
                      <Col md="6">
                        <strong><i className="fas fa-users me-2"></i>Usage:</strong>
                        <span className="ms-2">{selectedTemplate?.usageCount || 0}</span>
                      </Col>
                    </Row>
                    <Row className="mb-3">
                      <Col md="6">
                        <strong><i className="fas fa-toggle-on me-2"></i>Status:</strong>
                        <Badge bg={selectedTemplate?.isActive ? 'success' : 'secondary'} className="ms-2">
                          {selectedTemplate?.isActive ? 'Active' : 'Inactive'}
                        </Badge>
                      </Col>
                      <Col md="6">
                        <strong><i className="fas fa-star me-2"></i>Default:</strong>
                        <span className="ms-2">{selectedTemplate?.isDefault ? '✅ Yes' : '❌ No'}</span>
                      </Col>
                    </Row>
                  </Card.Body>
                </Card>
              </Tab>
            </Tabs>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowPreviewModal(false)}>
            <i className="fas fa-times me-2"></i>Close
          </Button>
        </Modal.Footer>
      </Modal>
    </Container>
  );
}

export default TemplateManager;
