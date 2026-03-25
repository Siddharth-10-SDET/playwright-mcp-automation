export const TestData = {
  users: {
    standard:    { username: 'standard_user',          password: 'secret_sauce' },
    locked:      { username: 'locked_out_user',         password: 'secret_sauce' },
    problem:     { username: 'problem_user',            password: 'secret_sauce' },
    performance: { username: 'performance_glitch_user', password: 'secret_sauce' },
    error:       { username: 'error_user',              password: 'secret_sauce' },
    visual:      { username: 'visual_user',             password: 'secret_sauce' },
    invalid:     { username: 'fake_user',               password: 'wrong_pass'   },
  },
  errors: {
    lockedOut:      'Sorry, this user has been locked out',
    credMismatch:   'Username and password do not match',
    usernameReq:    'Username is required',
    passwordReq:    'Password is required',
    unauthorised:   'You can only access',
  },
};
