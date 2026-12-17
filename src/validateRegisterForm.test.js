'use strict';

describe(`Function 'validateRegisterForm':`, () => {
  const validateRegisterForm = require('./validateRegisterForm');

  it(`should be declared`, () => {
    expect(validateRegisterForm).toBeInstanceOf(Function);
  });

  it(`should return an object`, () => {
    const result = validateRegisterForm('test@mail.com', 'P@ssword1!');

    expect(typeof result).toBe('object');
  });

  it(`should return success message for the valid input`, () => {
    const result = validateRegisterForm('test@mail.com', 'P@ssword1!');

    expect(result.code).toBe(200);
    expect(result.message).toBe('Email and password are valid.');
  });

  it(`should return success message for valid 'email' and 'password' with Ukrainian letters`, () => {
    const result = validateRegisterForm('test@mail.com', 'П@ароль1!');

    expect(result.code).toBe(200);
    expect(result.message).toBe('Email and password are valid.');
  });

  it(`should return error for valid 'email' and 'password' without number`, () => {
    const result = validateRegisterForm('test@mail.com', 'P@ssword');

    expect(result.code).toBe(422);
    expect(result.message).toBe('Password is invalid.');
  });

  it(`should return error for valid 'email' and 'password' has no uppercase letters`, () => {
    const result = validateRegisterForm('test@mail.com', 'p@ssword1');

    expect(result.code).toBe(422);
    expect(result.message).toBe('Password is invalid.');
  });

  it(`should return error for valid 'email' and 'password' has no special character`, () => {
    const result = validateRegisterForm('test@mail.com', 'password1');

    expect(result.code).toBe(422);
    expect(result.message).toBe('Password is invalid.');
  });

  it(`should return error for valid 'email' and 'password' is shorter than 8 characters`, () => {
    const result = validateRegisterForm('test@mail.com', '1P@sswo');

    expect(result.code).toBe(422);
    expect(result.message).toBe('Password is invalid.');
  });

  it(`should return error for valid 'email' and 'password' is longer than 16 characters`, () => {
    const result = validateRegisterForm('test@mail.com', 'P@ssword1!1234567');

    expect(result.code).toBe(422);
    expect(result.message).toBe('Password is invalid.');
  });

  it(`should return error for valid 'password' and 'email' has no @ symbol`, () => {
    const result = validateRegisterForm('testmail.com', 'P@ssword1!');

    expect(result.code).toBe(422);
    expect(result.message).toBe('Email is invalid.');
  });

  it(`should return error for valid 'password' and 'email' has no domain dot`, () => {
    const result = validateRegisterForm('test@com', 'P@ssword1!');

    expect(result.code).toBe(422);
    expect(result.message).toBe('Email is invalid.');
  });

  it(`should return error for valid 'password' and 'email' contains Ukrainian letters`, () => {
    const result = validateRegisterForm('тест@mail.com', 'P@ssword1!');

    expect(result.code).toBe(422);
    expect(result.message).toBe('Email is invalid.');
  });

  it(`should return error for valid 'password' and 'email' with double @ symbol`, () => {
    const result = validateRegisterForm('test@@mail.com', 'P@ssword1!');

    expect(result.code).toBe(422);
    expect(result.message).toBe('Email is invalid.');
  });

  it(`should return error for valid 'password' and 'email' with double '.'`, () => {
    const result = validateRegisterForm('test@mail..com', 'P@ssword1!');

    expect(result.code).toBe(422);
    expect(result.message).toBe('Email is invalid.');
  });

  it(`should return error for invalid input`, () => {
    const result = validateRegisterForm('test@com', 'ssword1');

    expect(result.code).toBe(500);
    expect(result.message).toBe('Password and email are invalid.');
  });
});
