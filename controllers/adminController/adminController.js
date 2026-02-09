import { Admin } from '../../models/adminSchema.js';

const getLogin = (req, res) => {
  if (req.session && req.session.adminId) {
    return res.redirect('/admin/dashboard');
  }
  res.render('admin/login', {
    title: 'Login | Trip It',
    error: null,
    success: null,
    email: '',
    errors: {}
  });
};

const postLogin = async (req, res) => {
  const { email, password } = req.body;
  const errors = {};

  const emailTrim = (email || '').trim().toLowerCase();
  if (!emailTrim) {
    errors.email = 'Email is required';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailTrim)) {
    errors.email = 'Please enter a valid email address';
  }

  if (!password) {
    errors.password = 'Password is required';
  } else if (password.length < 6) {
    errors.password = 'Password must be at least 6 characters';
  }

  if (Object.keys(errors).length > 0) {
    return res.status(400).render('admin/login', {
      title: 'Login | Trip It',
      error: 'Please fix the errors below.',
      success: null,
      email: emailTrim,
      errors
    });
  }

  try {
    const admin = await Admin.findOne({ email: emailTrim }).select('+password');
    if (!admin) {
      return res.status(401).render('admin/login', {
        title: 'Login | Trip It',
        error: 'Invalid email or password.',
        success: null,
        email: emailTrim,
        errors: {}
      });
    }

    const isMatch = await admin.comparePassword(password);
    if (!isMatch) {
      return res.status(401).render('admin/login', {
        title: 'Login | Trip It',
        error: 'Invalid email or password.',
        success: null,
        email: emailTrim,
        errors: {}
      });
    }

    req.session.adminId = admin._id.toString();
    req.session.adminEmail = admin.email;

    const adminData = { id: admin._id, name: admin.name, email: admin.email };

    if (req.accepts('json') || req.get('Accept')?.includes('application/json')) {
      return res.json({ success: true, admin: adminData });
    }

    res.redirect('/admin/dashboard');
  } catch (err) {
    console.error(err);
    res.status(500).render('admin/login', {
      title: 'Login | Trip It',
      error: 'Something went wrong. Please try again.',
      success: null,
      email: emailTrim,
      errors: {}
    });
  }
};

const getDashboard = (req, res) => {
  res.render('admin/dashboard', {
    title: 'Admin Dashboard | Trip It',
    admin: req.admin
  });
};

const logout = (req, res) => {
  req.session.destroy((err) => {
    if (err) {
      return res.redirect('/admin/dashboard');
    }
    res.clearCookie('tripit.sid');
    res.redirect('/admin/login');
  });
};

export { getLogin, postLogin, getDashboard, logout };
