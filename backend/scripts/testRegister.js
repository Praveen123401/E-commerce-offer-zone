const run = async () => {
  try {
    const res = await fetch('http://localhost:3000/api/v1/users/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: `ci-test-${Date.now()}@example.com`, password: 'secret123' }),
    });
    const body = await res.json().catch(() => ({}));
    console.log('status', res.status);
    console.log('body', body);
  } catch (err) {
    console.error('request error', err && err.stack ? err.stack : err);
  }
};

run();
