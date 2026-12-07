'use strict';

describe(`Function 'validateRegisterForm':`, () => {
  const validateRegisterForm = require('./validateRegisterForm');

  it('should be declared', () => {
    expect(validateRegisterForm).toBeInstanceOf(Function);
  });

  it('should return object', () => {
    expect(typeof validateRegisterForm('test@mail.com', 'P@ssword1!')).toBe(
      'object',
    );
  });

  it('should return success message for valid input', () => {
    expect(validateRegisterForm('test@mail.com', 'P@ssword1!')).toEqual({
      code: 200,
      message: 'Email and password are valid.',
    });
  });

  it('should accept a password with Cyrillic letters', () => {
    expect(validateRegisterForm('test@mail.com', 'Пароль1!')).toEqual({
      code: 200,
      message: 'Email and password are valid.',
    });
  });

  it('should accept a password with 8 characters', () => {
    expect(validateRegisterForm('test@mail.com', 'P@ssw1!a')).toEqual({
      code: 200,
      message: 'Email and password are valid.',
    });
  });

  it('should accept a password with 16 characters', () => {
    expect(validateRegisterForm('test@mail.com', 'P@ssword123456!A')).toEqual({
      code: 200,
      message: 'Email and password are valid.',
    });
  });

  it('should accept an email with an allowed special character', () => {
    expect(validateRegisterForm('test+mail@mail.com', 'P@ssword1!')).toEqual({
      code: 200,
      message: 'Email and password are valid.',
    });
  });

  it('should accept an email containing a digit', () => {
    expect(validateRegisterForm('test1@mail.com', 'P@ssword1!')).toEqual({
      code: 200,
      message: 'Email and password are valid.',
    });
  });

  it('should return error for invalid password without number', () => {
    expect(validateRegisterForm('test@mail.com', 'P@ssword')).toEqual({
      code: 422,
      message: 'Password is invalid.',
    });
  });

  it('should return error for invalid email', () => {
    expect(validateRegisterForm('test@com', 'P@ssword1!')).toEqual({
      code: 422,
      message: 'Email is invalid.',
    });
  });

  it('should return error when email and password are invalid', () => {
    expect(validateRegisterForm('test@com', 'ssword1')).toEqual({
      code: 500,
      message: 'Password and email are invalid.',
    });
  });

  it('should reject password without uppercase letter', () => {
    expect(validateRegisterForm('test@mail.com', 'password1!')).toEqual({
      code: 422,
      message: 'Password is invalid.',
    });
  });

  it('should reject password without special character', () => {
    expect(validateRegisterForm('test@mail.com', 'Password1')).toEqual({
      code: 422,
      message: 'Password is invalid.',
    });
  });

  it('should reject password shorter than 8 characters', () => {
    expect(validateRegisterForm('test@mail.com', 'Pa1!abc')).toEqual({
      code: 422,
      message: 'Password is invalid.',
    });
  });

  it('should reject password longer than 16 characters', () => {
    expect(validateRegisterForm('test@mail.com', 'Password123456!AB')).toEqual({
      code: 422,
      message: 'Password is invalid.',
    });
  });

  it('should reject email without @', () => {
    expect(validateRegisterForm('testmail.com', 'P@ssword1!')).toEqual({
      code: 422,
      message: 'Email is invalid.',
    });
  });

  it('should reject email with double dots', () => {
    expect(validateRegisterForm('test..mail@mail.com', 'P@ssword1!')).toEqual({
      code: 422,
      message: 'Email is invalid.',
    });
  });

  it('should reject email starting with a dot', () => {
    expect(validateRegisterForm('.test@mail.com', 'P@ssword1!')).toEqual({
      code: 422,
      message: 'Email is invalid.',
    });
  });

  it('should reject email with a dot after @', () => {
    expect(validateRegisterForm('test@.com', 'P@ssword1!')).toEqual({
      code: 422,
      message: 'Email is invalid.',
    });
  });

  it('should reject email ending with a dot', () => {
    expect(validateRegisterForm('test@mail.com.', 'P@ssword1!')).toEqual({
      code: 422,
      message: 'Email is invalid.',
    });
  });
});
