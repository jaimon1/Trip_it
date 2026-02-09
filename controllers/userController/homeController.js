export const getStatus = (req, res) => {
  res.json({ status: 'ok', message: 'TripIt API is running' });
};

export const getHealth = (req, res) => {
  res.json({ status: 'healthy', timestamp: new Date().toISOString() });
};
