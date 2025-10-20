const Messages = {
    CREATED: 'Data created successfully',
    UPDATED: 'Data updated successfully',
    DELETED: 'Data deleted successfully',
    FETCHED: 'Data fetched successfully',
    NOT_FOUND: 'Data not found',
    ALREADY_EXISTS: 'Data already exists',
    EMAIL: 'Email already exists please use new email.',
    NAME: 'Name already exists please use new name.',

  AUTH: {
    LOGIN_SUCCESS: 'Login successfully',
    LOGIN_FAILED: 'Invalid credentials',
    TOKEN_REQUIRED: 'Access token is required',
    TOKEN_INVALID: 'Token is invalid or expired',
    UNAUTHORIZED: 'You are not authorized to perform this action',
    NOT_VERIFIED : 'User not verified.'
  },

  VALIDATION: {
    FAILED: 'Validation failed',
    MISSING_FIELDS: 'Required fields are missing',
    File: 'File fields is missing',
  },

  SERVER: {
    ERROR: 'Internal server error',
    DATABASE_ERROR: 'Database error occurred',
  },

  COMMON: {
    SUCCESS: 'Operation successful',
    FAILED: 'Operation failed',
  }
};

export default Messages;
