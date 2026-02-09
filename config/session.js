import session from 'express-session';
import MongoStore from 'connect-mongo';
import mongoose from 'mongoose';

export const createSessionMiddleware = () =>
  session({
    secret: process.env.SESSION_SECRET || process.env.JWT_SECRET || 'tripit-session-secret',
    store: MongoStore.create({
      client: mongoose.connection.getClient(),
      dbName: process.env.MONGO_DB_NAME || 'tripit',
      collectionName: 'sessions',
      ttl: 7 * 24 * 60 * 60
    }),
    resave: false,
    saveUninitialized: false,
    name: 'tripit.sid',
    cookie: {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 7 * 24 * 60 * 60 * 1000
    }
  });
