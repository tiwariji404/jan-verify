// Mock in-memory store for verifications until Firebase is configured
const verificationsList = [];

export const submitVerification = (req, res) => {
  try {
    const { projectId, citizenId, visibility, matchesDescription, completionLevel, issue, description, latitude, longitude, evidenceUrl } = req.body;
    
    // Server-side validation
    if (!projectId || !citizenId) {
      return res.status(400).json({ success: false, message: 'Missing required identifiers' });
    }

    const verificationPayload = {
      id: Date.now().toString(),
      projectId,
      citizenId,
      visibility,
      matchesDescription,
      completionLevel,
      issue,
      description,
      location: { latitude, longitude },
      evidenceUrl,
      timestamp: new Date(),
      status: 'Verified',
      aiValidated: true // Assuming AI check passed if it reached here
    };

    verificationsList.push(verificationPayload);

    // Provide Trust Points
    const trustPointsAwarded = 50;

    res.status(201).json({
        success: true,
        message: 'Verification successfully saved!',
        data: verificationPayload,
        trustPointsAwarded
    });

  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to submit verification', error: error.message });
  }
};
