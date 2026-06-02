import { useState, useEffect } from 'react';

const GRAPHQL_ENDPOINT = 'http://localhost:4000/';

function App() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Form states
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [university, setUniversity] = useState('');

  // 1. Generic GraphQL Fetch API Helper
  const executeGraphQL = async (query, variables = {}) => {
    const response = await fetch(GRAPHQL_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ query, variables }),
    });

    const result = await response.json();
    if (result.errors && result.errors.length > 0) {
      throw new Error(result.errors[0].message);
    }
    return result.data;
  };

  // 2. Fetch all users from GraphQL Subgraph Gateway
  const fetchUsers = async () => {
    setLoading(true);
    setError(null);
    const query = `
      query GetUsers {
        getUsers {
          id
          name
          email
          university
        }
      }
    `;
    try {
      const data = await executeGraphQL(query);
      setUsers(data.getUsers || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // 3. Handle new user registration mutation
  const handleRegister = async (e) => {
    e.preventDefault();
    if (!name || !email || !university) return;

    setLoading(true);
    setError(null);

    const mutation = `
      mutation RegisterUser($name: String!, $email: String!, $university: String!) {
        registerUser(name: $name, email: $email, university: $university) {
          id
          name
        }
      }
    `;

    try {
      const data = await executeGraphQL(mutation, { name, email, university });
      alert(`Welcome to PairUp, ${data.registerUser.name}!`);
      
      // Reset form fields
      setName('');
      setEmail('');
      setUniversity('');
      
      // Refresh directory list asynchronously
      await fetchUsers();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Synchronize members on component mount
  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <div style={{ padding: '2rem', fontFamily: 'system-ui, sans-serif', maxWidth: '900px', margin: '0 auto' }}>
      <header style={{ borderBottom: '1px solid #eee', paddingBottom: '1rem', marginBottom: '2rem' }}>
        <h1 style={{ margin: 0, color: '#3b82f6' }}>PairUp React Client</h1>
        <p style={{ margin: '0.5rem 0 0 0', color: '#666' }}>Template setup dengan integrasi Fetch API ke GraphQL Gateway (Apollo Federation)</p>
      </header>

      {error && (
        <div style={{ padding: '1rem', backgroundColor: '#fee2e2', color: '#b91c1c', borderRadius: '6px', marginBottom: '1.5rem' }}>
          <strong>Error:</strong> {error}
        </div>
      )}

      <div style={{ display: 'flex', gap: '2rem', flexDirection: 'row', flexWrap: 'wrap' }}>
        {/* Left Column: Registration Form Boilerplate */}
        <section style={{ flex: 1, minWidth: '300px', padding: '1.5rem', border: '1px solid #e5e7eb', borderRadius: '8px', backgroundColor: '#f9fafb' }}>
          <h2 style={{ marginTop: 0, marginBottom: '1.5rem' }}>Join the Network</h2>
          
          <form onSubmit={handleRegister}>
            <div style={{ marginBottom: '1rem' }}>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>Full Name</label>
              <input 
                type="text" 
                value={name} 
                onChange={(e) => setName(e.target.value)} 
                placeholder="e.g. Alex Carter"
                required 
                style={{ width: '100%', padding: '0.6rem', border: '1px solid #d1d5db', borderRadius: '4px', boxSizing: 'border-box' }}
              />
            </div>

            <div style={{ marginBottom: '1rem' }}>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>Email Address</label>
              <input 
                type="email" 
                value={email} 
                onChange={(e) => setEmail(e.target.value)} 
                placeholder="e.g. alex@university.edu"
                required 
                style={{ width: '100%', padding: '0.6rem', border: '1px solid #d1d5db', borderRadius: '4px', boxSizing: 'border-box' }}
              />
            </div>

            <div style={{ marginBottom: '1.5rem' }}>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>University</label>
              <input 
                type="text" 
                value={university} 
                onChange={(e) => setUniversity(e.target.value)} 
                placeholder="e.g. Stanford University"
                required 
                style={{ width: '100%', padding: '0.6rem', border: '1px solid #d1d5db', borderRadius: '4px', boxSizing: 'border-box' }}
              />
            </div>

            <button 
              type="submit" 
              disabled={loading} 
              style={{ 
                width: '100%', 
                padding: '0.75rem', 
                backgroundColor: '#3b82f6', 
                color: '#fff', 
                border: 'none', 
                borderRadius: '4px', 
                fontWeight: 600, 
                cursor: 'pointer',
                opacity: loading ? 0.7 : 1
              }}
            >
              {loading ? 'Processing...' : 'Register Account'}
            </button>
          </form>
        </section>

        {/* Right Column: Active Members List Boilerplate */}
        <section style={{ flex: 1, minWidth: '300px', padding: '1.5rem', border: '1px solid #e5e7eb', borderRadius: '8px' }}>
          <h2 style={{ marginTop: 0, marginBottom: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            Active Members
            <span style={{ fontSize: '1rem', fontWeight: 'normal', backgroundColor: '#eff6ff', color: '#1d4ed8', padding: '0.2rem 0.6rem', borderRadius: '9999px' }}>
              {users.length} connected
            </span>
          </h2>

          {loading && users.length === 0 ? (
            <p style={{ color: '#666' }}>Loading active members directory...</p>
          ) : (
            <div style={{ maxHeight: '400px', overflowY: 'auto' }}>
              {users.map((user) => (
                <div key={user.id} style={{ padding: '1rem 0', borderBottom: '1px solid #f3f4f6' }}>
                  <h3 style={{ margin: 0, fontSize: '1.1rem', fontWeight: 600 }}>{user.name}</h3>
                  <p style={{ margin: '0.25rem 0', color: '#4b5563', fontSize: '0.9rem' }}>{user.university}</p>
                  <span style={{ fontSize: '0.8rem', color: '#9ca3af' }}>{user.email}</span>
                </div>
              ))}

              {users.length === 0 && (
                <div style={{ textAlign: 'center', padding: '2rem 0', color: '#9ca3af' }}>
                  <p>Belum ada mahasiswa terdaftar.</p>
                </div>
              )}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

export default App;
