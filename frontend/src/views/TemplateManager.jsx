import React, { useState, useEffect } from "react";
import {
  Card,
  Container,
  Row,
  Col,
  Button,
  Badge,
  Modal,
  Form,
  Alert
} from "react-bootstrap";
import api from "../api";

function TemplateManager() {
  const [templates, setTemplates] = useState([]);
  const [stats, setStats] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [showPreviewModal, setShowPreviewModal] = useState(false);
  const [selectedTemplate, setSelectedTemplate] = useState(null);

  useEffect(() => {
    fetchTemplates();
    fetchStats();
  }, []);

  const fetchTemplates = async () => {
    try {
      setLoading(true);
      const { data } = await api.get('/admin/templates');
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

  const handlePreview = (template) => {
    setSelectedTemplate(template);
    setShowPreviewModal(true);
  };

  const handleToggleActive = async (templateId) => {
    // Implement toggle active status
    console.log('Toggle active for template:', templateId);
  };

  const handleSetDefault = async (templateId) => {
    // Implement set as default
    console.log('Set default template:', templateId);
  };

  return (
    <Container fluid>
      {/* Header Stats */}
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
              <h3 className="text-success">{stats.totalResumes || 0}</h3>
              <p className="text-muted mb-0">Total Resumes Created</p>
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

      {/* Template List */}
      <Row>
        <Col md="12">
          <Card>
            <Card.Header>
              <Card.Title as="h4">Resume Templates</Card.Title>
              <p className="card-category mb-0">Manage available resume templates</p>
            </Card.Header>
            <Card.Body>
              {error && (
                <Alert variant="danger" dismissible onClose={() => setError(null)}>
                  {error}
                </Alert>
              )}

              {loading ? (
                <div className="text-center py-5">
                  <div className="spinner-border text-primary" />
                  <p className="mt-2">Loading templates...</p>
                </div>
              ) : (
                <Row>
                  {templates.map((template) => (
                    <Col md="4" key={template.id} className="mb-4">
                      <Card className="h-100">
                        <div 
                          className="template-preview bg-light d-flex align-items-center justify-content-center"
                          style={{ height: '200px', cursor: 'pointer' }}
                          onClick={() => handlePreview(template)}
                        >
                          {template.preview ? (
                            <img 
                              src={template.preview} 
                              alt={template.name}
                              style={{ maxWidth: '100%', maxHeight: '100%' }}
                            />
                          ) : (
                            <div className="text-center">
                              <i className="fas fa-file-alt fa-3x text-muted mb-2"></i>
                              <p className="text-muted">No Preview</p>
                            </div>
                          )}
                        </div>
                        <Card.Body>
                          <div className="d-flex justify-content-between align-items-start mb-2">
                            <h5 className="mb-0">{template.name}</h5>
                            <div>
                              {template.isDefault && (
                                <Badge bg="primary" className="me-1">Default</Badge>
                              )}
                              <Badge bg={template.isActive ? 'success' : 'secondary'}>
                                {template.isActive ? 'Active' : 'Inactive'}
                              </Badge>
                            </div>
                          </div>
                          <p className="text-muted small mb-2">{template.description}</p>
                          <div className="d-flex justify-content-between align-items-center mb-3">
                            <small className="text-muted">
                              <i className="fas fa-users me-1"></i>
                              {template.usageCount} uses
                            </small>
                            <Badge bg="info">{template.category}</Badge>
                          </div>
                          <div className="d-grid gap-2">
                            <Button 
                              variant="outline-primary" 
                              size="sm"
                              onClick={() => handlePreview(template)}
                            >
                              <i className="fas fa-eye me-1"></i>
                              Preview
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

      {/* Upload Template Modal */}
      <Modal 
        show={showUploadModal} 
        onHide={() => setShowUploadModal(false)}
        size="lg"
      >
        <Modal.Header closeButton>
          <Modal.Title>Upload New Template</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Alert variant="info">
            <strong>Note:</strong> Templates are React components. Upload a .jsx or .js file with your template component.
          </Alert>
          <Form>
            <Form.Group className="mb-3">
              <Form.Label>Template Name</Form.Label>
              <Form.Control type="text" placeholder="e.g., Modern Professional" />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Description</Form.Label>
              <Form.Control as="textarea" rows={2} placeholder="Brief description of the template" />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Category</Form.Label>
              <Form.Select>
                <option value="professional">Professional</option>
                <option value="creative">Creative</option>
                <option value="traditional">Traditional</option>
                <option value="modern">Modern</option>
              </Form.Select>
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Template Component File (.jsx)</Form.Label>
              <Form.Control type="file" accept=".jsx,.js" />
              <Form.Text className="text-muted">
                Upload a React component file for the resume template
              </Form.Text>
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Preview Image (optional)</Form.Label>
              <Form.Control type="file" accept="image/*" />
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowUploadModal(false)}>
            Cancel
          </Button>
          <Button variant="primary">
            <i className="fas fa-upload me-1"></i>
            Upload Template
          </Button>
        </Modal.Footer>
      </Modal>

      {/* Preview Modal */}
      <Modal 
        show={showPreviewModal} 
        onHide={() => setShowPreviewModal(false)}
        size="xl"
      >
        <Modal.Header closeButton>
          <Modal.Title>{selectedTemplate?.name} - Preview</Modal.Title>
        </Modal.Header>
        <Modal.Body style={{ minHeight: '500px' }}>
          <div className="text-center">
            <p className="text-muted">Template preview will be rendered here</p>
            {selectedTemplate && (
              <div>
                <h5>{selectedTemplate.name}</h5>
                <p>{selectedTemplate.description}</p>
                <Badge bg="info">{selectedTemplate.category}</Badge>
              </div>
            )}
          </div>
        </Modal.Body>
      </Modal>
    </Container>
  );
}

export default TemplateManager;
