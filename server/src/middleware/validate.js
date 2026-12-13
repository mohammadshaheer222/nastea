const ApiError = require('../utils/ApiError');

/**
 * Validates req[target] against a Zod schema and replaces it with parsed data.
 */
function validate(schema, target = 'body') {
  return (req, _res, next) => {
    const result = schema.safeParse(req[target]);
    if (!result.success) {
      const formattedErrors = result.error.issues.map((issue) => ({
        path: issue.path.join('.'),
        message: issue.message,
      }));
      return next(
        new ApiError(400, formattedErrors[0]?.message || 'Validation failed', formattedErrors)
      );
    }
    req[target] = result.data;
    return next();
  };
}

module.exports = validate;
