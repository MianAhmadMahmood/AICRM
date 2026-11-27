 export class ApiError extends Error {
   constructor(statusCode, message) {
     super(message);
     this.statusCode = statusCode;
     this.isOperational = true; // Mark as operational error
     Error.captureStackTrace?.(this, this.constructor);
     this.message = message;1
   }
 } 