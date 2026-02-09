import { Admin } from '../models/adminSchema.js';

export const adminAuth = async (req, res, next) => {
  try {
    if (!req.session || !req.session.adminId) {
      if (req.accepts('html')) {
        return res.redirect('/admin/login');
      }
      return res.status(401).json({ error: 'Authentication required' });
    }

    const admin = await Admin.findById(req.session.adminId).select('-password');
    if (!admin) {
      req.session.destroy();
      if (req.accepts('html')) {
        return res.redirect('/admin/login');
      }
      return res.status(401).json({ error: 'Invalid session' });
    }

    req.admin = {
      id: admin._id,
      name: admin.name,
      email: admin.email
    };
    next();
  } catch (err) {
    if (req.accepts('html')) {
      return res.redirect('/admin/login');
    }
    return res.status(401).json({ error: 'Authentication failed' });
  }
};
