import { body, validationResult } from 'express-validator';

// Middleware to handle validation errors
export const validate = (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({
            success: false,
            errors: errors.array(),
        });
    }
    next();
};

// Validation rules for login route
export const loginValidator = [
    body('emailOrUsername')
        .trim()
        .notEmpty()
        .withMessage('Email or username is required')
        .custom((value) => {
            // Check if it's a valid email
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            // Check if it's a valid username (3-30 chars, alphanumeric, underscore, hyphen)
            const usernameRegex = /^[a-zA-Z0-9_-]{3,30}$/;

            if (!emailRegex.test(value) && !usernameRegex.test(value)) {
                throw new Error('Please provide a valid email or username (3-30 characters)');
            }
            return true;
        }),

    body('password')
        .notEmpty()
        .withMessage('Password is required')
        .isStrongPassword({
            minLength: 8,
            minLowercase: 1,
            minUppercase: 1,
            minNumbers: 1,
            minSymbols: 1,
        })
        .withMessage('Password must be at least 8 characters long'),

    validate
];
