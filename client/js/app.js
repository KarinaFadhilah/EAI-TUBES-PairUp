/**
 * PairUp Client - Application Controller (Vanilla JS)
 * Handles GraphQL data fetching, mutations, UX state transitions, and responsive toast alerts.
 */

// Configure the backend GraphQL endpoint
const GRAPHQL_ENDPOINT = 'http://localhost:4000/';

// Premium avatar color palettes for custom initial-based avatars
const AVATAR_PALETTES = [
  { bg: 'linear-gradient(135deg, #ff6b6b 0%, #ff8e53 100%)', shadow: 'rgba(255, 107, 107, 0.4)' },
  { bg: 'linear-gradient(135deg, #4e65ff 0%, #92effd 100%)', shadow: 'rgba(78, 101, 255, 0.4)' },
  { bg: 'linear-gradient(135deg, #7f00ff 0%, #e100ff 100%)', shadow: 'rgba(127, 0, 255, 0.4)' },
  { bg: 'linear-gradient(135deg, #11998e 0%, #38ef7d 100%)', shadow: 'rgba(17, 153, 142, 0.4)' },
  { bg: 'linear-gradient(135deg, #fc4a1a 0%, #f7b733 100%)', shadow: 'rgba(252, 74, 26, 0.4)' },
  { bg: 'linear-gradient(135deg, #f857a6 0%, #ff5858 100%)', shadow: 'rgba(248, 87, 166, 0.4)' }
];

/**
 * Hash string to retrieve a consistent aesthetic theme
 * @param {string} seed - Input string to hash
 */
function getAvatarPalette(seed) {
  let hash = 0;
  for (let i = 0; i < seed.length; i++) {
    hash = seed.charCodeAt(i) + ((hash << 5) - hash);
  }
  const index = Math.abs(hash) % AVATAR_PALETTES.length;
  return AVATAR_PALETTES[index];
}

/**
 * Parse initials from a user's full name
 * @param {string} name - User full name
 */
function getInitials(name) {
  if (!name) return '??';
  const parts = name.trim().split(/\s+/);
  if (parts.length >= 2) {
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }
  return parts[0].substring(0, 2).toUpperCase();
}

/**
 * Instantly display a custom premium glassmorphic toast notification
 * @param {string} title - Main header of notification
 * @param {string} message - Detail message
 * @param {'success'|'error'|'info'} type - Theme of notification
 */
function showToast(title, message, type = 'success') {
  const container = document.getElementById('toast-container');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.setAttribute('role', 'alert');

  let iconSvg = '';
  if (type === 'success') {
    iconSvg = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>`;
  } else if (type === 'error') {
    iconSvg = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>`;
  } else {
    iconSvg = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>`;
  }

  toast.innerHTML = `
    <div class="toast-icon" aria-hidden="true">${iconSvg}</div>
    <div class="toast-content">
      <div class="toast-title">${title}</div>
      <div class="toast-message">${message}</div>
    </div>
    <button class="toast-close" aria-label="Dismiss Alert">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
    </button>
  `;

  container.appendChild(toast);

  // Smooth dismiss when click close button
  toast.querySelector('.toast-close').addEventListener('click', () => {
    dismissToast(toast);
  });

  // Auto-expire after 5 seconds
  setTimeout(() => {
    if (toast.parentNode) {
      dismissToast(toast);
    }
  }, 5000);
}

function dismissToast(toast) {
  toast.classList.add('toast-out');
  toast.addEventListener('animationend', () => {
    toast.remove();
  });
}

/**
 * Fetch existing users from the GraphQL backend and render them
 */
async function fetchUsers() {
  const userListContainer = document.getElementById('user-list');
  const countBadge = document.getElementById('members-count');
  if (!userListContainer) return;

  // 1. Inject skeleton loaders into user grid
  userListContainer.innerHTML = '';
  const skeletonCount = 4;
  for (let i = 0; i < skeletonCount; i++) {
    userListContainer.innerHTML += `
      <div class="skeleton-card" aria-hidden="true">
        <div class="skeleton-avatar skeleton"></div>
        <div class="skeleton-details">
          <div class="skeleton-text title skeleton"></div>
          <div class="skeleton-text subtitle skeleton"></div>
          <div class="skeleton-text badge skeleton"></div>
        </div>
      </div>
    `;
  }

  // Define GraphQL Query
  const getUsersQuery = {
    query: `
      query GetUsers {
        getUsers {
          id
          name
          email
          university
        }
      }
    `
  };

  try {
    // 2. Fetch data from backend
    const response = await fetch(GRAPHQL_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(getUsersQuery)
    });

    if (!response.ok) {
      throw new Error(`HTTP network error: status ${response.status}`);
    }

    const result = await response.json();

    if (result.errors && result.errors.length > 0) {
      throw new Error(result.errors[0].message);
    }

    const users = result.data?.getUsers || [];

    // Update members count badge
    countBadge.textContent = `${users.length} connected`;
    countBadge.style.opacity = '1';

    // 3. Render items
    userListContainer.innerHTML = '';

    if (users.length === 0) {
      // Empty state
      userListContainer.innerHTML = `
        <div class="empty-state">
          <div class="empty-state-icon" aria-hidden="true">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>
          </div>
          <h3 class="empty-state-title">No Active Members</h3>
          <p class="empty-state-desc">The PairUp network is currently quiet. Be the first to register and invite your peers!</p>
        </div>
      `;
      return;
    }

    // Populate user cards
    users.forEach((user, index) => {
      const palette = getAvatarPalette(user.name + user.id);
      const initials = getInitials(user.name);
      
      const card = document.createElement('div');
      card.className = 'user-card';
      card.style.setProperty('--avatar-shadow-color', palette.shadow);
      card.style.animationDelay = `${index * 0.05}s`;

      card.innerHTML = `
        <div class="avatar-container" style="--avatar-bg: ${palette.bg}" aria-hidden="true">
          ${initials}
        </div>
        <div class="user-details">
          <h3 class="user-name" title="${user.name}">${user.name}</h3>
          <p class="user-email" title="${user.email}">${user.email}</p>
          <div class="user-uni-badge" title="${user.university}">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 10v6M2 10l10-5 10 5-10 5z"></path><path d="M6 12v5c0 2 2 3 6 3s6-1 6-3v-5"></path></svg>
            <span class="user-uni-text">${user.university}</span>
          </div>
        </div>
      `;
      
      userListContainer.appendChild(card);
    });

  } catch (error) {
    console.error('Failed to load user list:', error);
    
    // Show error toast
    showToast('Failed to Load Directory', 'Could not establish connection with GraphQL servers.', 'error');
    
    // Display interactive error block
    countBadge.textContent = 'Offline';
    userListContainer.innerHTML = `
      <div class="empty-state">
        <div class="empty-state-icon" aria-hidden="true" style="color: #ef4444">
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>
        </div>
        <h3 class="empty-state-title">Connection Failed</h3>
        <p class="empty-state-desc">We couldn't connect to the local server at <code>http://localhost:4000/</code>. Make sure your backend service is running.</p>
        <button id="btn-retry" class="retry-button">Retry Connection</button>
      </div>
    `;

    document.getElementById('btn-retry')?.addEventListener('click', () => {
      fetchUsers();
    });
  }
}

/**
 * Handle user registration form submissions via GraphQL mutation
 * @param {Event} event - Submit event
 */
async function handleRegistration(event) {
  event.preventDefault();

  const form = event.target;
  const submitButton = document.getElementById('btn-submit');
  const btnText = submitButton.querySelector('.btn-text');
  const btnSpinner = submitButton.querySelector('.btn-spinner');

  const nameInput = document.getElementById('input-name');
  const emailInput = document.getElementById('input-email');
  const uniInput = document.getElementById('input-university');

  const name = nameInput.value.trim();
  const email = emailInput.value.trim();
  const university = uniInput.value.trim();

  if (!name || !email || !university) {
    showToast('Incomplete fields', 'Please fill out all registration criteria.', 'info');
    return;
  }

  // 1. Activate loading state on registration controls
  submitButton.disabled = true;
  nameInput.disabled = true;
  emailInput.disabled = true;
  uniInput.disabled = true;
  btnText.textContent = 'Registering Student...';
  btnSpinner.classList.remove('hidden');

  // Define GraphQL Mutation parameters
  const registerMutation = {
    query: `
      mutation RegisterUser($name: String!, $email: String!, $university: String!) {
        registerUser(name: $name, email: $email, university: $university) {
          id
          name
        }
      }
    `,
    variables: {
      name,
      email,
      university
    }
  };

  try {
    // 2. Submit Mutation POST Request
    const response = await fetch(GRAPHQL_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(registerMutation)
    });

    if (!response.ok) {
      throw new Error(`HTTP network error: status ${response.status}`);
    }

    const result = await response.json();

    if (result.errors && result.errors.length > 0) {
      throw new Error(result.errors[0].message);
    }

    const newUser = result.data?.registerUser;

    if (newUser) {
      // 3. On success, trigger standard alert AND custom notification, clear inputs, and refresh list
      // Fulfill: "alert the user, and re-run fetchUsers()"
      showToast('Registration Successful', `Welcome to PairUp, ${newUser.name}!`, 'success');
      alert(`Welcome to PairUp, ${newUser.name}! Your student account was successfully registered.`);

      form.reset();
      await fetchUsers();
    } else {
      throw new Error('Registration succeeded but returned no user object data.');
    }

  } catch (error) {
    console.error('Registration failed:', error);
    showToast('Registration Error', error.message || 'Server did not respond.', 'error');
    alert(`Registration Failed: ${error.message || 'Check connection details.'}`);
  } finally {
    // 4. Restore controls back to interactive states
    submitButton.disabled = false;
    nameInput.disabled = false;
    emailInput.disabled = false;
    uniInput.disabled = false;
    btnText.textContent = 'Create Account';
    btnSpinner.classList.add('hidden');
  }
}

// Bind listeners on window load
document.addEventListener('DOMContentLoaded', () => {
  // Bind registration form submission
  const registerForm = document.getElementById('register-form');
  if (registerForm) {
    registerForm.addEventListener('submit', handleRegistration);
  }

  // Perform initial data sync
  fetchUsers();
});
