import jwt from 'jsonwebtoken';
import 'dotenv/config.js';
import { error } from '../utils/responseUtil.js';
import StatusCodes from '../constants/statusCodes.js';
import Messages from '../constants/messages.js';

const verifyAccessToken = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader?.startsWith('Bearer '))
    return error(res, StatusCodes.UNAUTHORIZED, Messages.AUTH.TOKEN_REQUIRED);

  const token = authHeader.split(' ')[1];
  try {
    const decoded = jwt.verify(token, process.env.JWT_ACCESS_SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    if (err.name === 'TokenExpiredError') {
      return error(res, StatusCodes.UNAUTHORIZED, "Session expired. Please log in again.");
    }

    return error(res, StatusCodes.FORBIDDEN, Messages.AUTH.TOKEN_INVALID);
  }
};

export default verifyAccessToken;