// Mock Database for Projects
const MOCK_PROJECTS = [
  { id: '1', name: 'NH-44 Highway Maintenance', location: 'Gwalior Center', status: 'Ongoing', lat: 26.2185, lng: 78.1820, progress: '40%' },
  { id: '2', name: 'Primary School Renovation', location: 'Lashkar', status: 'Needs Verification', lat: 26.2050, lng: 78.1630, progress: '85%' },
];

export const getLocalProjects = (req, res) => {
  // In a real app we'd use req.query.lat and req.query.lng to filter by geolocation
  try {
    res.status(200).json({
      success: true,
      data: MOCK_PROJECTS
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server Error', error: error.message });
  }
};

export const getProjectById = (req, res) => {
  try {
    const project = MOCK_PROJECTS.find(p => p.id === req.params.id);
    if (!project) {
      return res.status(404).json({ success: false, message: 'Project not found' });
    }
    res.status(200).json({
      success: true,
      data: project
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server Error' });
  }
};
