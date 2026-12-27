/* ==========================================================================
   Kotha — Pure Vanilla JavaScript Conversational Workspace
   Zero dependencies · localStorage persistence · BroadcastChannel live sync
   Ready for direct GitHub Pages hosting alongside index.html & style.css
   ========================================================================== */

const STORAGE_KEY = 'kotha_workspace_v1';
const CHANNEL_NAME = 'kotha_realtime_bus_v1';

const AVATAR_COLORS = [
  '#0d6e6e',
  '#1d5d8c',
  '#3d4fb8',
  '#63449e',
  '#7a3e65',
  '#a63f4b',
  '#b4532a',
  '#9c6b1c',
  '#276749',
  '#2b7a78',
  '#455a64',
  '#374151',
];

const AVATAR_EMOJIS = [
  '', '😊', '😎', '🌸', '🦋', '🎧',
  '☕', '🌙', '⭐', '🔥', '🎨', '📚',
  '🐱', '🐼', '🌿', '⚡', '🎯', '🚀',
];

const GROUP_EMOJIS = [
  '💬', '🎉', '📚', '☕', '🎮', '🎵',
  '✈️', '🍕', '🏆', '🌙', '🏡', '💻',
];

const STATUS_OPTIONS = [
  'Available',
  'Busy',
  'Away',
  'At Work',
  'In a Good Mood',
  'Studying',
];

const ACCENT_OPTIONS = [
  { id: 'teal', label: 'Teal', color: '#0d6e6e' },
  { id: 'indigo', label: 'Indigo', color: '#3d4fb8' },
  { id: 'plum', label: 'Plum', color: '#7a3e65' },
  { id: 'forest', label: 'Forest', color: '#276749' },
  { id: 'ocean', label: 'Ocean', color: '#1d5d8c' },
];

const QUICK_REACTIONS = ['👍', '❤️', '😂', '😮', '😢', '🔥'];

const EMOJI_DATA = [
  {
    id: 'smileys',
    icon: '😊',
    label: 'Smileys',
    items: [
      ['😀', 'grinning happy'], ['😃', 'smile joy'], ['😄', 'laugh happy'], ['😁', 'grin'],
      ['😅', 'sweat smile'], ['😂', 'laugh cry lol'], ['🤣', 'rofl laugh'], ['😊', 'blush happy'],
      ['😇', 'angel innocent'], ['🙂', 'slight smile'], ['😉', 'wink'], ['😌', 'relieved calm'],
      ['😍', 'heart eyes love'], ['🥰', 'hearts love'], ['😘', 'kiss love'], ['😋', 'yum'],
      ['😎', 'cool sunglasses'], ['🤩', 'star eyes wow'], ['🥳', 'party celebrate'], ['😏', 'smirk'],
      ['🤔', 'think hmm'], ['🤫', 'shh quiet'], ['🤭', 'giggle oops'], ['😴', 'sleep tired'],
      ['😔', 'sad pensive'], ['😢', 'cry sad'], ['😭', 'sob cry'], ['😮', 'wow surprised'],
      ['😱', 'shock scared'], ['😡', 'angry mad'], ['🤯', 'mind blown'], ['🥺', 'pleading cute'],
    ],
  },
  {
    id: 'gestures',
    icon: '👍',
    label: 'Gestures',
    items: [
      ['👍', 'thumbs up yes good'], ['👎', 'thumbs down no'], ['👏', 'clap bravo'], ['🙌', 'hooray hands'],
      ['🙏', 'please thanks pray'], ['🤝', 'handshake deal'], ['✌️', 'peace victory'], ['🤞', 'fingers crossed luck'],
      ['🤟', 'love you hand'], ['👌', 'ok nice'], ['💪', 'strong muscle'], ['👋', 'wave hello hi bye'],
      ['🫶', 'heart hands love'], ['❤️', 'red heart love'], ['🧡', 'orange heart'], ['💛', 'yellow heart'],
      ['💚', 'green heart'], ['💙', 'blue heart'], ['💜', 'purple heart'], ['🤍', 'white heart'],
      ['💔', 'broken heart'], ['💖', 'sparkle heart'], ['💯', 'hundred perfect'], ['✨', 'sparkles shine'],
    ],
  },
  {
    id: 'fun',
    icon: '🎉',
    label: 'Activities',
    items: [
      ['🎉', 'party confetti'], ['🎊', 'celebration'], ['🎈', 'balloon birthday'], ['🎁', 'gift present'],
      ['🎂', 'cake birthday'], ['🔥', 'fire lit hot'], ['⭐', 'star'], ['🌟', 'glowing star'],
      ['🎵', 'music note'], ['🎶', 'music song'], ['🎧', 'headphones'], ['🎬', 'movie film'],
      ['🎮', 'game controller'], ['⚽', 'football soccer'], ['🏏', 'cricket'], ['🏆', 'trophy win'],
      ['📚', 'books study'], ['💻', 'laptop code'], ['📱', 'phone'], ['📸', 'camera photo'],
      ['🎨', 'art paint'], ['🚀', 'rocket launch'], ['✈️', 'airplane travel'], ['🛵', 'ride scooter'],
    ],
  },
  {
    id: 'food',
    icon: '☕',
    label: 'Food & Nature',
    items: [
      ['☕', 'coffee tea cha'], ['🍵', 'tea green'], ['🧋', 'boba milk tea'], ['🥤', 'drink juice'],
      ['🍕', 'pizza'], ['🍔', 'burger'], ['🍟', 'fries'], ['🍜', 'noodles ramen'],
      ['🍛', 'curry rice'], ['🍚', 'biryani rice'], ['🍦', 'ice cream'], ['🍫', 'chocolate'],
      ['🍓', 'strawberry'], ['🥭', 'mango'], ['🌸', 'flower blossom'], ['🌹', 'rose'],
      ['🌻', 'sunflower'], ['🌿', 'leaf plant'], ['🌙', 'moon night'], ['☀️', 'sun morning'],
      ['🌧️', 'rain'], ['🌈', 'rainbow'], ['🐱', 'cat'], ['🐶', 'dog'],
    ],
  },
  {
    id: 'symbols',
    icon: '✅',
    label: 'Symbols',
    items: [
      ['✅', 'check done yes'], ['❌', 'cross no cancel'], ['⚡', 'lightning fast'], ['💡', 'idea light'],
      ['📌', 'pin note'], ['⏰', 'clock time alarm'], ['📅', 'calendar date'], ['💬', 'chat message'],
      ['🔔', 'bell notify'], ['🔒', 'lock private'], ['🌍', 'earth world'], ['🏠', 'home house'],
      ['🫶', 'love care'], ['🤝', 'friend trust'], ['💭', 'thought'], ['❗', 'alert'],
      ['❓', 'question'], ['💤', 'sleep zzz'], ['🎶', 'song'], ['🌈', 'hope'],
    ],
  },
];

/* ==========================================================================
   Seed Initial Dataset
   ========================================================================== */
function createSeedState() {
  const now = Date.now();
  const min = 60 * 1000;
  const hour = 60 * min;

  return {
    currentUserId: 'u_sadia',
    theme: 'light',
    accent: 'teal',
    recentEmojis: ['😊', '😂', '❤️', '👍', '🔥', '☕', '🎉', '🙏'],
    users: {
      u_sadia: {
        id: 'u_sadia',
        name: 'Sadia Jahan',
        username: 'sadia',
        bio: 'Design enthusiast, tea lover, always up for a good conversation.',
        status: 'Available',
        avatarColor: '#0d6e6e',
        avatarEmoji: '🌸',
        avatarImage: '',
        friends: ['u_nafis', 'u_tania', 'u_rafiq'],
        blocked: [],
      },
      u_nafis: {
        id: 'u_nafis',
        name: 'Nafis Ahmed',
        username: 'nafis',
        bio: 'Building side projects & exploring coffee spots in Dhaka.',
        status: 'At Work',
        avatarColor: '#1d5d8c',
        avatarEmoji: '🎧',
        avatarImage: '',
        friends: ['u_sadia', 'u_tania', 'u_rafiq'],
        blocked: [],
      },
      u_tania: {
        id: 'u_tania',
        name: 'Tania Rahman',
        username: 'tania',
        bio: 'Books, evening walks, and weekend photography.',
        status: 'In a Good Mood',
        avatarColor: '#7a3e65',
        avatarEmoji: '📚',
        avatarImage: '',
        friends: ['u_sadia', 'u_nafis'],
        blocked: [],
      },
      u_rafiq: {
        id: 'u_rafiq',
        name: 'Rafiq Hasan',
        username: 'rafiq',
        bio: 'Cricket weekends and late-night playlists.',
        status: 'Available',
        avatarColor: '#276749',
        avatarEmoji: '😎',
        avatarImage: '',
        friends: ['u_sadia', 'u_nafis'],
        blocked: [],
      },
      u_mitu: {
        id: 'u_mitu',
        name: 'Mitu Chowdhury',
        username: 'mitu',
        bio: 'Sketching ideas and learning frontend web craft.',
        status: 'Studying',
        avatarColor: '#3d4fb8',
        avatarEmoji: '🎨',
        avatarImage: '',
        friends: [],
        blocked: [],
      },
      u_arman: {
        id: 'u_arman',
        name: 'Arman Kabir',
        username: 'arman',
        bio: 'Travel stories, street food, and classic movies.',
        status: 'Away',
        avatarColor: '#b4532a',
        avatarEmoji: '🚀',
        avatarImage: '',
        friends: [],
        blocked: [],
      },
    },
    friendRequests: [
      {
        id: 'fr_seed_1',
        from: 'u_mitu',
        to: 'u_sadia',
        createdAt: now - 35 * min,
      },
    ],
    conversations: {
      dm_nafis_sadia: {
        id: 'dm_nafis_sadia',
        type: 'direct',
        members: ['u_sadia', 'u_nafis'],
        nicknames: {
          u_nafis: 'Captain',
        },
        createdAt: now - 2 * 24 * hour,
        lastReadBy: {
          u_sadia: now - 2 * min,
          u_nafis: now - 10 * min,
        },
      },
      dm_sadia_tania: {
        id: 'dm_sadia_tania',
        type: 'direct',
        members: ['u_sadia', 'u_tania'],
        nicknames: {},
        createdAt: now - 1 * 24 * hour,
        lastReadBy: {
          u_sadia: now - 3 * hour,
          u_tania: now - 1 * hour,
        },
      },
      grp_adda: {
        id: 'grp_adda',
        type: 'group',
        name: 'Evening Adda',
        description: 'Weekend plans, tea spots, and random updates.',
        avatarEmoji: '☕',
        avatarColor: '#3d4fb8',
        adminId: 'u_sadia',
        members: ['u_sadia', 'u_nafis', 'u_tania', 'u_rafiq'],
        nicknames: {
          u_rafiq: 'Chef',
        },
        createdAt: now - 20 * hour,
        lastReadBy: {
          u_sadia: now - 1 * min,
          u_nafis: now - 40 * min,
          u_tania: now - 40 * min,
          u_rafiq: now - 20 * min,
        },
      },
    },
    messages: {
      dm_nafis_sadia: [
        {
          id: 'm1',
          senderId: 'u_nafis',
          text: 'Hey Sadia! Ajke bikal e free acho? Cha khete ber hote pari.',
          timestamp: now - 3 * hour,
          reactions: { '👍': ['u_sadia'] },
          replyTo: null,
          system: false,
          deleted: false,
        },
        {
          id: 'm2',
          senderId: 'u_sadia',
          text: 'Haan, 5 tar dike free achi! Notun cafe-tay jabo?',
          timestamp: now - 2.8 * hour,
          reactions: { '❤️': ['u_nafis'] },
          replyTo: null,
          system: false,
          deleted: false,
        },
        {
          id: 'm3',
          senderId: 'u_nafis',
          text: 'Sounds great ☕ Ami Tania ar Rafiq keo group e bole dicchi!',
          timestamp: now - 18 * min,
          reactions: {},
          replyTo: null,
          system: false,
          deleted: false,
        },
      ],
      dm_sadia_tania: [
        {
          id: 'm4',
          senderId: 'u_tania',
          text: 'Did you finish that novel yet? Ami sesher chapter e achi 😍',
          timestamp: now - 90 * min,
          reactions: {},
          replyTo: null,
          system: false,
          deleted: false,
        },
      ],
      grp_adda: [
        {
          id: 'm5',
          senderId: 'system',
          text: 'Sadia created the group "Evening Adda"',
          timestamp: now - 20 * hour,
          reactions: {},
          replyTo: null,
          system: true,
          deleted: false,
        },
        {
          id: 'm6',
          senderId: 'u_rafiq',
          text: 'Weekend e sobai mile cricket + biryani plan kori? 🏏',
          timestamp: now - 55 * min,
          reactions: { '🔥': ['u_sadia', 'u_nafis'], '😂': ['u_tania'] },
          replyTo: null,
          system: false,
          deleted: false,
        },
        {
          id: 'm7',
          senderId: 'u_tania',
          text: 'Count me in for the food part at least 😄',
          timestamp: now - 42 * min,
          reactions: { '😂': ['u_rafiq'] },
          replyTo: { id: 'm6', senderId: 'u_rafiq', text: 'Weekend e sobai mile cricket + biryani plan kori? 🏏' },
          system: false,
          deleted: false,
        },
      ],
    },
  };
}

/* ==========================================================================
   State & Persistence
   ========================================================================== */
let state = loadState();
const tabId = `tab_${Math.random().toString(36).slice(2, 9)}`;
let bc = null;

try {
  if ('BroadcastChannel' in window) {
    bc = new BroadcastChannel(CHANNEL_NAME);
  }
} catch {
  bc = null;
}

// UI-only ephemeral state
let ui = {
  activeTab: 'chats',
  chatFilter: 'all',
  chatSearch: '',
  friendTab: 'all',
  friendSearch: '',
  activeConvId: state.conversations.dm_nafis_sadia ? 'dm_nafis_sadia' : null,
  drawerOpen: false,
  emojiOpen: false,
  emojiCategory: 'smileys',
  emojiSearch: '',
  replyTo: null,
  typingUsers: {}, // convId -> { userId: expiresAt }
  lastTypingSent: 0,
  reactionTargetMsgId: null,
};

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      const seed = createSeedState();
      localStorage.setItem(STORAGE_KEY, JSON.stringify(seed));
      return seed;
    }
    const parsed = JSON.parse(raw);
    if (!parsed || !parsed.users || !parsed.currentUserId || !parsed.users[parsed.currentUserId]) {
      const seed = createSeedState();
      localStorage.setItem(STORAGE_KEY, JSON.stringify(seed));
      return seed;
    }
    return parsed;
  } catch {
    return createSeedState();
  }
}

function saveState(broadcast = true) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    showToast('Storage is full. Try using a smaller avatar image.');
    return;
  }
  if (broadcast && bc) {
    bc.postMessage({ type: 'state_update', fromTab: tabId });
  }
}

function currentUser() {
  return state.users[state.currentUserId];
}

function emitTyping(convId) {
  if (!bc || !convId) return;
  const now = Date.now();
  if (now - ui.lastTypingSent < 1200) return;
  ui.lastTypingSent = now;
  bc.postMessage({
    type: 'typing',
    convId,
    userId: state.currentUserId,
    fromTab: tabId,
  });
}

if (bc) {
  bc.onmessage = (event) => {
    const data = event.data;
    if (!data || data.fromTab === tabId) return;
    if (data.type === 'state_update') {
      const prevUser = state.currentUserId;
      state = loadState();
      // Keep this tab signed into its own account for multi-tab live chat!
      if (state.users[prevUser]) {
        state.currentUserId = prevUser;
      }
      renderAll();
    } else if (data.type === 'typing' && data.convId && data.userId !== state.currentUserId) {
      if (!ui.typingUsers[data.convId]) ui.typingUsers[data.convId] = {};
      ui.typingUsers[data.convId][data.userId] = Date.now() + 2800;
      if (ui.activeConvId === data.convId) {
        renderTypingBar();
      }
      setTimeout(() => {
        if (ui.typingUsers[data.convId] && ui.typingUsers[data.convId][data.userId] <= Date.now()) {
          delete ui.typingUsers[data.convId][data.userId];
          if (ui.activeConvId === data.convId) renderTypingBar();
        }
      }, 2900);
    }
  };
}

// Also listen to storage events as fallback across tabs
window.addEventListener('storage', (e) => {
  if (e.key === STORAGE_KEY && e.newValue) {
    const prevUser = state.currentUserId;
    try {
      const incoming = JSON.parse(e.newValue);
      if (incoming && incoming.users) {
        state = incoming;
        if (state.users[prevUser]) {
          state.currentUserId = prevUser;
        }
        renderAll();
      }
    } catch {
      // ignore malformed storage write
    }
  }
});

/* ==========================================================================
   Utility Helpers
   ========================================================================== */
function uid(prefix = 'id') {
  return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
}

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function isSafeImageUrl(url) {
  if (!url || typeof url !== 'string') return false;
  const trimmed = url.trim();
  return (
    trimmed.startsWith('data:image/') ||
    trimmed.startsWith('https://') ||
    trimmed.startsWith('http://')
  );
}

function getInitials(name) {
  const parts = String(name || '?').trim().split(/\s+/);
  if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase();
  return (parts[0] || '?').slice(0, 2).toUpperCase();
}

function renderAvatarHtml(entity, sizeClass = 'avatar-md', isGroup = false) {
  const bg = escapeHtml(entity?.avatarColor || '#0d6e6e');
  const alt = escapeHtml(entity?.name || 'Avatar');
  if (!isGroup && entity?.avatarImage && isSafeImageUrl(entity.avatarImage)) {
    return `<span class="avatar ${sizeClass}" style="background:${bg}"><img src="${escapeHtml(entity.avatarImage)}" alt="${alt}" referrerpolicy="no-referrer" /></span>`;
  }
  if (entity?.avatarEmoji) {
    return `<span class="avatar ${sizeClass}" style="background:${bg}"><span class="avatar-emoji">${escapeHtml(entity.avatarEmoji)}</span></span>`;
  }
  return `<span class="avatar ${sizeClass}" style="background:${bg}">${escapeHtml(getInitials(entity?.name))}</span>`;
}

function getDisplayName(userId, conv = null) {
  const user = state.users[userId];
  if (!user) return 'Former User';
  if (conv && conv.nicknames && conv.nicknames[userId]) {
    return conv.nicknames[userId];
  }
  return user.name;
}

function getDirectConvId(a, b) {
  return `dm_${[a, b].sort().join('_')}`;
}

function getDirectPartner(conv) {
  if (!conv || conv.type !== 'direct') return null;
  const partnerId = conv.members.find((id) => id !== state.currentUserId) || conv.members[0];
  return state.users[partnerId] || null;
}

function isBlockedByMe(userId) {
  const me = currentUser();
  return Boolean(me && me.blocked && me.blocked.includes(userId));
}

function hasBlockedMe(userId) {
  const other = state.users[userId];
  return Boolean(other && other.blocked && other.blocked.includes(state.currentUserId));
}

function isFriend(userId) {
  const me = currentUser();
  return Boolean(me && me.friends && me.friends.includes(userId));
}

function formatTime(ts) {
  const d = new Date(ts);
  return d.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
}

function formatRelativeTime(ts) {
  if (!ts) return '';
  const now = new Date();
  const d = new Date(ts);
  const sameDay =
    d.getFullYear() === now.getFullYear() &&
    d.getMonth() === now.getMonth() &&
    d.getDate() === now.getDate();
  if (sameDay) return formatTime(ts);
  const yesterday = new Date(now);
  yesterday.setDate(now.getDate() - 1);
  if (
    d.getFullYear() === yesterday.getFullYear() &&
    d.getMonth() === yesterday.getMonth() &&
    d.getDate() === yesterday.getDate()
  ) {
    return 'Yesterday';
  }
  return d.toLocaleDateString([], { month: 'short', day: 'numeric' });
}

function formatDateLabel(ts) {
  const now = new Date();
  const d = new Date(ts);
  const sameDay =
    d.getFullYear() === now.getFullYear() &&
    d.getMonth() === now.getMonth() &&
    d.getDate() === now.getDate();
  if (sameDay) return 'Today';
  const yesterday = new Date(now);
  yesterday.setDate(now.getDate() - 1);
  if (
    d.getFullYear() === yesterday.getFullYear() &&
    d.getMonth() === yesterday.getMonth() &&
    d.getDate() === yesterday.getDate()
  ) {
    return 'Yesterday';
  }
  return d.toLocaleDateString([], { weekday: 'short', month: 'short', day: 'numeric' });
}

function isEmojiOnly(text) {
  const trimmed = String(text || '').trim();
  if (!trimmed) return false;
  // Remove whitespace and match up to 3 emoji graphemes
  const stripped = trimmed.replace(/\s+/g, '');
  if (stripped.length > 14) return false;
  try {
    const emojiRe = /^(\p{Extended_Pictographic}|\p{Emoji_Component}|\u200d|\ufe0f)+$/u;
    return emojiRe.test(stripped);
  } catch {
    return false;
  }
}

function getUnreadCount(conv) {
  const msgs = state.messages[conv.id] || [];
  const lastRead = (conv.lastReadBy && conv.lastReadBy[state.currentUserId]) || 0;
  let count = 0;
  for (const m of msgs) {
    if (!m.system && m.senderId !== state.currentUserId && m.timestamp > lastRead) {
      count++;
    }
  }
  return count;
}

function getIncomingRequests() {
  return state.friendRequests.filter(
    (r) => r.to === state.currentUserId && state.users[r.from] && !isBlockedByMe(r.from)
  );
}

function getOutgoingRequests() {
  return state.friendRequests.filter(
    (r) => r.from === state.currentUserId && state.users[r.to]
  );
}

function addSystemMessage(convId, text) {
  if (!state.messages[convId]) state.messages[convId] = [];
  state.messages[convId].push({
    id: uid('sys'),
    senderId: 'system',
    text,
    timestamp: Date.now(),
    reactions: {},
    replyTo: null,
    system: true,
    deleted: false,
  });
}

function showToast(message) {
  const stack = document.getElementById('toast-stack');
  if (!stack) return;
  const el = document.createElement('div');
  el.className = 'toast';
  el.textContent = message;
  stack.appendChild(el);
  setTimeout(() => {
    el.style.opacity = '0';
    el.style.transition = 'opacity 180ms ease';
    setTimeout(() => el.remove(), 200);
  }, 2600);
}

/* ==========================================================================
   Theme & Accent Sync
   ========================================================================== */
function applyAppearance() {
  document.documentElement.setAttribute('data-theme', state.theme === 'dark' ? 'dark' : 'light');
  document.documentElement.setAttribute('data-accent', state.accent || 'teal');
}

function toggleTheme() {
  state.theme = state.theme === 'dark' ? 'light' : 'dark';
  applyAppearance();
  saveState();
}

/* ==========================================================================
   DOM References
   ========================================================================== */
const appEl = document.getElementById('app');
const convListEl = document.getElementById('conversation-list');
const friendsListEl = document.getElementById('friends-list');
const profileEditorEl = document.getElementById('profile-editor');

const chatEmptyEl = document.getElementById('chat-empty');
const chatActiveEl = document.getElementById('chat-active');
const chatHeaderAvatarEl = document.getElementById('chat-header-avatar');
const chatHeaderNameEl = document.getElementById('chat-header-name');
const chatHeaderMetaEl = document.getElementById('chat-header-meta');
const messagesViewportEl = document.getElementById('messages-viewport');
const messagesListEl = document.getElementById('messages-list');
const typingBarEl = document.getElementById('typing-bar');
const blockedBannerEl = document.getElementById('blocked-banner');
const blockedBannerTextEl = document.getElementById('blocked-banner-text');
const btnBannerUnblockEl = document.getElementById('btn-banner-unblock');
const composerWrapEl = document.getElementById('composer-wrap');
const composerFormEl = document.getElementById('composer-form');
const messageInputEl = document.getElementById('message-input');
const replyPreviewEl = document.getElementById('reply-preview');
const replyPreviewAuthorEl = document.getElementById('reply-preview-author');
const replyPreviewTextEl = document.getElementById('reply-preview-text');

const emojiPopoverEl = document.getElementById('emoji-popover');
const emojiCategoriesEl = document.getElementById('emoji-categories');
const emojiGridEl = document.getElementById('emoji-grid');
const emojiSearchEl = document.getElementById('input-emoji-search');
const btnEmojiToggleEl = document.getElementById('btn-emoji-toggle');

const infoDrawerEl = document.getElementById('info-drawer');
const drawerBackdropEl = document.getElementById('drawer-backdrop');
const drawerTitleEl = document.getElementById('drawer-title');
const drawerBodyEl = document.getElementById('drawer-body');

const modalBackdropEl = document.getElementById('modal-backdrop');
const modalTitleEl = document.getElementById('modal-title');
const modalBodyEl = document.getElementById('modal-body');

const reactionPickerEl = document.getElementById('reaction-picker');

/* ==========================================================================
   Rendering — Navigation & Badges
   ========================================================================== */
function renderNavAndBadges() {
  const me = currentUser();
  // Active tab buttons (desktop rail + mobile bottom bar)
  document.querySelectorAll('[data-tab]').forEach((btn) => {
    const active = btn.dataset.tab === ui.activeTab;
    btn.classList.toggle('is-active', active);
    if (active) btn.setAttribute('aria-current', 'page');
    else btn.removeAttribute('aria-current');
  });

  // Sidebar panel visibility
  document.querySelectorAll('.sidebar-panel').forEach((panel) => {
    panel.classList.toggle('is-active', panel.id === `panel-${ui.activeTab}`);
  });

  // Rail avatar
  const railAvatarBtn = document.getElementById('btn-open-account-switcher');
  if (railAvatarBtn && me) {
    railAvatarBtn.innerHTML = renderAvatarHtml(me, 'avatar-sm');
    railAvatarBtn.title = `${me.name} (@${me.username}) — Switch account`;
  }

  // Unread chat count
  const myConvs = Object.values(state.conversations).filter((c) => c.members.includes(state.currentUserId));
  const totalUnread = myConvs.reduce((acc, c) => acc + getUnreadCount(c), 0);
  updateBadge('badge-chats', totalUnread);
  updateBadge('mob-badge-chats', totalUnread);

  // Incoming friend requests count
  const reqCount = getIncomingRequests().length;
  updateBadge('badge-friends', reqCount);
  updateBadge('mob-badge-friends', reqCount);

  const inlineCount = document.getElementById('req-inline-count');
  if (inlineCount) {
    if (reqCount > 0) {
      inlineCount.textContent = reqCount;
      inlineCount.hidden = false;
    } else {
      inlineCount.hidden = true;
    }
  }
}

function updateBadge(id, count) {
  const el = document.getElementById(id);
  if (!el) return;
  if (count > 0) {
    el.textContent = count > 99 ? '99+' : String(count);
    el.hidden = false;
  } else {
    el.hidden = true;
  }
}

/* ==========================================================================
   Rendering — Conversation List
   ========================================================================== */
function renderConversationList() {
  const query = ui.chatSearch.trim().toLowerCase();
  const list = Object.values(state.conversations)
    .filter((c) => c.members.includes(state.currentUserId))
    .filter((c) => {
      if (ui.chatFilter === 'direct') return c.type === 'direct';
      if (ui.chatFilter === 'group') return c.type === 'group';
      return true;
    })
    .map((conv) => {
      const msgs = state.messages[conv.id] || [];
      const lastMsg = msgs.length ? msgs[msgs.length - 1] : null;
      const partner = conv.type === 'direct' ? getDirectPartner(conv) : null;
      const title =
        conv.type === 'group'
          ? conv.name
          : partner
          ? getDisplayName(partner.id, conv)
          : 'Conversation';
      const subtitleSearch = partner ? `${partner.name} ${partner.username}` : conv.description || '';
      return { conv, lastMsg, partner, title, subtitleSearch };
    })
    .filter((item) => {
      if (!query) return true;
      return (
        item.title.toLowerCase().includes(query) ||
        item.subtitleSearch.toLowerCase().includes(query)
      );
    })
    .sort((a, b) => {
      const ta = a.lastMsg ? a.lastMsg.timestamp : a.conv.createdAt;
      const tb = b.lastMsg ? b.lastMsg.timestamp : b.conv.createdAt;
      return tb - ta;
    });

  if (!list.length) {
    convListEl.innerHTML = `
      <div class="list-empty">
        <strong>No conversations found</strong>
        ${query ? 'Try a different name or nickname.' : 'Add a friend or create a group to start talking.'}
      </div>
    `;
    return;
  }

  convListEl.innerHTML = list
    .map(({ conv, lastMsg, partner, title }) => {
      const isActive = ui.activeConvId === conv.id;
      const unread = getUnreadCount(conv);
      const avatarHtml =
        conv.type === 'group'
          ? renderAvatarHtml({ name: conv.name, avatarColor: conv.avatarColor, avatarEmoji: conv.avatarEmoji }, 'avatar-md', true)
          : renderAvatarHtml(partner, 'avatar-md');

      let previewText = 'No messages yet';
      let muted = true;
      if (partner && isBlockedByMe(partner.id)) {
        previewText = 'Blocked user';
        muted = true;
      } else if (lastMsg) {
        muted = false;
        if (lastMsg.deleted) {
          previewText = 'Message removed';
          muted = true;
        } else if (lastMsg.system) {
          previewText = lastMsg.text;
          muted = true;
        } else {
          const prefix =
            lastMsg.senderId === state.currentUserId
              ? 'You: '
              : conv.type === 'group'
              ? `${getDisplayName(lastMsg.senderId, conv)}: `
              : '';
          previewText = prefix + lastMsg.text;
        }
      }

      const timeStr = lastMsg ? formatRelativeTime(lastMsg.timestamp) : formatRelativeTime(conv.createdAt);

      return `
        <button type="button" class="conv-item ${isActive ? 'is-active' : ''}" data-open-conv="${escapeHtml(conv.id)}" role="listitem">
          ${avatarHtml}
          <span class="conv-body">
            <span class="conv-top">
              <span class="conv-name">${escapeHtml(title)}</span>
              <span class="conv-time">${escapeHtml(timeStr)}</span>
            </span>
            <span class="conv-bottom">
              <span class="conv-preview ${muted ? 'is-muted' : ''}">${escapeHtml(previewText)}</span>
              ${unread > 0 ? `<span class="conv-unread">${unread}</span>` : ''}
            </span>
          </span>
        </button>
      `;
    })
    .join('');
}

/* ==========================================================================
   Rendering — Friends Panel (Friends / Requests / Add / Blocked)
   ========================================================================== */
function renderFriendsPanel() {
  const me = currentUser();
  const q = ui.friendSearch.trim().toLowerCase();

  document.querySelectorAll('[data-friend-tab]').forEach((btn) => {
    const active = btn.dataset.friendTab === ui.friendTab;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-selected', String(active));
  });

  if (ui.friendTab === 'all') {
    const friends = (me.friends || [])
      .map((id) => state.users[id])
      .filter(Boolean)
      .filter((u) => {
        if (!q) return true;
        const dm = state.conversations[getDirectConvId(me.id, u.id)];
        const nick = dm?.nicknames?.[u.id] || '';
        return (
          u.name.toLowerCase().includes(q) ||
          u.username.toLowerCase().includes(q) ||
          nick.toLowerCase().includes(q)
        );
      });

    if (!friends.length) {
      friendsListEl.innerHTML = `
        <div class="list-empty">
          <strong>${q ? 'No matching friends' : 'No friends yet'}</strong>
          Open the Add tab to send friend requests.
        </div>
      `;
      return;
    }

    friendsListEl.innerHTML =
      `<div class="list-section-title"><span>Your Friends</span><span>${friends.length}</span></div>` +
      friends
        .map((u) => {
          const dmId = getDirectConvId(me.id, u.id);
          const dm = state.conversations[dmId];
          const nick = dm?.nicknames?.[u.id];
          const display = nick || u.name;
          const meta = nick ? `${u.name} · @${u.username}` : `@${u.username} · ${u.status || 'Available'}`;
          return `
            <div class="person-card-block">
              <div class="person-card-top">
                ${renderAvatarHtml(u, 'avatar-md')}
                <div class="person-info">
                  <div class="person-name">${escapeHtml(display)}</div>
                  <div class="person-meta">${escapeHtml(meta)}</div>
                </div>
              </div>
              <div class="person-card-actions">
                <button type="button" class="btn-primary btn-sm" data-action="msg-user" data-user-id="${escapeHtml(u.id)}">Message</button>
                <button type="button" class="btn-secondary btn-sm" data-action="nick-direct" data-user-id="${escapeHtml(u.id)}">Nickname</button>
                <button type="button" class="btn-ghost btn-sm" data-action="block-user" data-user-id="${escapeHtml(u.id)}">Block</button>
                <button type="button" class="btn-ghost btn-sm" data-action="unfriend-user" data-user-id="${escapeHtml(u.id)}">Remove</button>
              </div>
            </div>
          `;
        })
        .join('');
    return;
  }

  if (ui.friendTab === 'requests') {
    const incoming = getIncomingRequests().filter((r) => {
      const u = state.users[r.from];
      return !q || u.name.toLowerCase().includes(q) || u.username.toLowerCase().includes(q);
    });
    const outgoing = getOutgoingRequests().filter((r) => {
      const u = state.users[r.to];
      return !q || u.name.toLowerCase().includes(q) || u.username.toLowerCase().includes(q);
    });

    if (!incoming.length && !outgoing.length) {
      friendsListEl.innerHTML = `
        <div class="list-empty">
          <strong>No pending requests</strong>
          Friend requests you receive or send will appear here.
        </div>
      `;
      return;
    }

    let html = '';
    if (incoming.length) {
      html += `<div class="list-section-title"><span>Incoming Requests</span><span>${incoming.length}</span></div>`;
      html += incoming
        .map((req) => {
          const u = state.users[req.from];
          return `
            <div class="person-card-block">
              <div class="person-card-top">
                ${renderAvatarHtml(u, 'avatar-md')}
                <div class="person-info">
                  <div class="person-name">${escapeHtml(u.name)}</div>
                  <div class="person-meta">@${escapeHtml(u.username)} · ${escapeHtml(formatRelativeTime(req.createdAt))}</div>
                </div>
              </div>
              <div class="person-card-actions">
                <button type="button" class="btn-primary btn-sm" data-action="accept-req" data-req-id="${escapeHtml(req.id)}">Accept</button>
                <button type="button" class="btn-secondary btn-sm" data-action="decline-req" data-req-id="${escapeHtml(req.id)}">Decline</button>
                <button type="button" class="btn-ghost btn-sm" data-action="block-user" data-user-id="${escapeHtml(u.id)}">Block</button>
              </div>
            </div>
          `;
        })
        .join('');
    }
    if (outgoing.length) {
      html += `<div class="list-section-title"><span>Sent Requests</span><span>${outgoing.length}</span></div>`;
      html += outgoing
        .map((req) => {
          const u = state.users[req.to];
          return `
            <div class="person-row">
              ${renderAvatarHtml(u, 'avatar-md')}
              <div class="person-info">
                <div class="person-name">${escapeHtml(u.name)}</div>
                <div class="person-meta">@${escapeHtml(u.username)} · Pending</div>
              </div>
              <button type="button" class="btn-secondary btn-sm" data-action="cancel-req" data-req-id="${escapeHtml(req.id)}">Cancel</button>
            </div>
          `;
        })
        .join('');
    }
    friendsListEl.innerHTML = html;
    return;
  }

  if (ui.friendTab === 'discover') {
    const others = Object.values(state.users).filter(
      (u) =>
        u.id !== me.id &&
        !isBlockedByMe(u.id) &&
        !hasBlockedMe(u.id) &&
        (!q || u.name.toLowerCase().includes(q) || u.username.toLowerCase().includes(q))
    );

    if (!others.length) {
      friendsListEl.innerHTML = `
        <div class="list-empty">
          <strong>No people found</strong>
          Try searching with another name or create a new local account.
        </div>
      `;
      return;
    }

    friendsListEl.innerHTML =
      `<div class="list-section-title"><span>Discover People</span><span>${others.length}</span></div>` +
      others
        .map((u) => {
          const alreadyFriend = isFriend(u.id);
          const sentReq = state.friendRequests.find((r) => r.from === me.id && r.to === u.id);
          const recvReq = state.friendRequests.find((r) => r.from === u.id && r.to === me.id);

          let actionHtml = `<button type="button" class="btn-primary btn-sm" data-action="send-req" data-user-id="${escapeHtml(u.id)}">Add Friend</button>`;
          if (alreadyFriend) {
            actionHtml = `<button type="button" class="btn-secondary btn-sm" data-action="msg-user" data-user-id="${escapeHtml(u.id)}">Message</button>`;
          } else if (sentReq) {
            actionHtml = `<button type="button" class="btn-secondary btn-sm" data-action="cancel-req" data-req-id="${escapeHtml(sentReq.id)}">Pending</button>`;
          } else if (recvReq) {
            actionHtml = `<button type="button" class="btn-primary btn-sm" data-action="accept-req" data-req-id="${escapeHtml(recvReq.id)}">Accept</button>`;
          }

          return `
            <div class="person-row">
              ${renderAvatarHtml(u, 'avatar-md')}
              <div class="person-info">
                <div class="person-name">${escapeHtml(u.name)}</div>
                <div class="person-meta">@${escapeHtml(u.username)} · ${escapeHtml(u.bio || u.status)}</div>
              </div>
              <div class="person-actions">${actionHtml}</div>
            </div>
          `;
        })
        .join('');
    return;
  }

  // Blocked tab
  const blocked = (me.blocked || [])
    .map((id) => state.users[id])
    .filter(Boolean)
    .filter((u) => !q || u.name.toLowerCase().includes(q) || u.username.toLowerCase().includes(q));

  if (!blocked.length) {
    friendsListEl.innerHTML = `
      <div class="list-empty">
        <strong>No blocked users</strong>
        People you block cannot send you messages or friend requests.
      </div>
    `;
    return;
  }

  friendsListEl.innerHTML =
    `<div class="list-section-title"><span>Blocked Users</span><span>${blocked.length}</span></div>` +
    blocked
      .map(
        (u) => `
          <div class="person-row">
            ${renderAvatarHtml(u, 'avatar-md')}
            <div class="person-info">
              <div class="person-name">${escapeHtml(u.name)}</div>
              <div class="person-meta">@${escapeHtml(u.username)} · Blocked</div>
            </div>
            <button type="button" class="btn-secondary btn-sm" data-action="unblock-user" data-user-id="${escapeHtml(u.id)}">Unblock</button>
          </div>
        `
      )
      .join('');
}

/* ==========================================================================
   Rendering — Profile Editor Panel
   ========================================================================== */
function renderProfilePanel() {
  const me = currentUser();
  if (!me) return;

  profileEditorEl.innerHTML = `
    <div class="profile-hero">
      ${renderAvatarHtml(me, 'avatar-xl')}
      <h2 class="profile-hero-name">${escapeHtml(me.name)}</h2>
      <div class="profile-hero-handle">@${escapeHtml(me.username)} · ${escapeHtml(me.status || 'Available')}</div>
      <p class="profile-hero-bio">${escapeHtml(me.bio || 'Add a short bio so friends know what you are up to.')}</p>
    </div>

    <form id="profile-form" autocomplete="off">
      <div class="form-group">
        <label class="form-label" for="prof-name">Display name</label>
        <input type="text" id="prof-name" class="form-input" maxlength="40" required value="${escapeHtml(me.name)}" />
      </div>

      <div class="form-group">
        <label class="form-label" for="prof-username">Username</label>
        <input type="text" id="prof-username" class="form-input" maxlength="24" required value="${escapeHtml(me.username)}" />
        <div class="form-hint">Lowercase letters, numbers, or underscores.</div>
      </div>

      <div class="form-group">
        <label class="form-label" for="prof-bio">Bio</label>
        <textarea id="prof-bio" class="form-textarea" maxlength="160" placeholder="Write something about yourself">${escapeHtml(me.bio || '')}</textarea>
      </div>

      <div class="form-group">
        <label class="form-label" for="prof-status">Mood / Status</label>
        <select id="prof-status" class="form-select">
          ${STATUS_OPTIONS.map(
            (st) => `<option value="${escapeHtml(st)}" ${me.status === st ? 'selected' : ''}>${escapeHtml(st)}</option>`
          ).join('')}
        </select>
      </div>

      <div class="form-group">
        <span class="form-label">Avatar color</span>
        <div class="swatch-grid">
          ${AVATAR_COLORS.map(
            (color) => `
              <button
                type="button"
                class="swatch-btn ${me.avatarColor === color ? 'is-selected' : ''}"
                style="background:${color}"
                data-prof-color="${color}"
                aria-label="Choose avatar color ${color}"
              ></button>
            `
          ).join('')}
        </div>
      </div>

      <div class="form-group">
        <span class="form-label">Avatar icon (optional)</span>
        <div class="avatar-emoji-grid">
          ${AVATAR_EMOJIS.map(
            (em) => `
              <button
                type="button"
                class="avatar-emoji-btn ${!me.avatarImage && (me.avatarEmoji || '') === em ? 'is-selected' : ''}"
                data-prof-emoji="${escapeHtml(em)}"
                title="${em ? 'Use emoji avatar' : 'Use initials'}"
              >${em || escapeHtml(getInitials(me.name))}</button>
            `
          ).join('')}
        </div>
      </div>

      <div class="form-group">
        <span class="form-label">Profile photo</span>
        <div class="avatar-upload-row">
          <label class="btn-secondary btn-sm" style="cursor:pointer;">
            Upload Photo
            <input type="file" id="prof-photo-file" accept="image/*" hidden />
          </label>
          ${me.avatarImage ? `<button type="button" class="btn-ghost btn-sm" id="btn-remove-photo">Remove</button>` : ''}
        </div>
      </div>

      <button type="submit" class="btn-primary btn-block">Save Profile</button>
    </form>

    <hr class="profile-divider" />

    <div class="form-group">
      <span class="form-label">Chat accent color</span>
      <div class="accent-grid">
        ${ACCENT_OPTIONS.map(
          (acc) => `
            <button
              type="button"
              class="accent-btn ${state.accent === acc.id ? 'is-selected' : ''}"
              data-set-accent="${acc.id}"
            >
              <span class="accent-dot" style="background:${acc.color}"></span>
              <span>${acc.label}</span>
            </button>
          `
        ).join('')}
      </div>
    </div>

    <div class="form-group">
      <button type="button" class="btn-secondary btn-block" id="btn-prof-toggle-theme">
        Switch to ${state.theme === 'dark' ? 'Light' : 'Dark'} Mode
      </button>
    </div>

    <div class="form-group">
      <button type="button" class="btn-danger btn-block" id="btn-reset-demo">
        Reset Local Data
      </button>
    </div>

    <div class="local-note">
      Messages, friends, groups, nicknames, and blocked users are saved locally in your browser and sync live across open tabs.
    </div>
  `;
}

/* ==========================================================================
   Rendering — Active Chat View
   ========================================================================== */
function renderActiveChat() {
  const conv = ui.activeConvId ? state.conversations[ui.activeConvId] : null;
  if (!conv || !conv.members.includes(state.currentUserId)) {
    chatEmptyEl.hidden = false;
    chatActiveEl.hidden = true;
    closeDrawer();
    return;
  }

  chatEmptyEl.hidden = true;
  chatActiveEl.hidden = false;

  // Mark as read
  const msgs = state.messages[conv.id] || [];
  if (msgs.length) {
    const newestTs = msgs[msgs.length - 1].timestamp;
    if (!conv.lastReadBy) conv.lastReadBy = {};
    if ((conv.lastReadBy[state.currentUserId] || 0) < newestTs) {
      conv.lastReadBy[state.currentUserId] = newestTs;
      saveState(false);
      renderNavAndBadges();
      renderConversationList();
    }
  }

  const partner = conv.type === 'direct' ? getDirectPartner(conv) : null;
  if (conv.type === 'group') {
    chatHeaderAvatarEl.innerHTML = renderAvatarHtml(
      { name: conv.name, avatarColor: conv.avatarColor, avatarEmoji: conv.avatarEmoji },
      'avatar-md',
      true
    );
    chatHeaderNameEl.textContent = conv.name;
    chatHeaderMetaEl.textContent = `${conv.members.length} members`;
    document.getElementById('btn-header-nickname').title = 'Member nicknames';
  } else if (partner) {
    const display = getDisplayName(partner.id, conv);
    const hasNick = Boolean(conv.nicknames && conv.nicknames[partner.id]);
    chatHeaderAvatarEl.innerHTML = renderAvatarHtml(partner, 'avatar-md');
    chatHeaderNameEl.textContent = display;
    chatHeaderMetaEl.textContent = hasNick
      ? `${partner.name} · @${partner.username} · ${partner.status || 'Available'}`
      : `@${partner.username} · ${partner.status || 'Available'}`;
    document.getElementById('btn-header-nickname').title = 'Set nickname';
  }

  // Block enforcement
  const iBlocked = partner && isBlockedByMe(partner.id);
  const theyBlocked = partner && hasBlockedMe(partner.id);

  if (iBlocked) {
    composerWrapEl.hidden = true;
    blockedBannerEl.hidden = false;
    blockedBannerTextEl.textContent = `You blocked ${partner.name}. Unblock to continue messaging.`;
    btnBannerUnblockEl.hidden = false;
    btnBannerUnblockEl.dataset.userId = partner.id;
  } else if (theyBlocked) {
    composerWrapEl.hidden = true;
    blockedBannerEl.hidden = false;
    blockedBannerTextEl.textContent = 'You cannot send messages in this conversation right now.';
    btnBannerUnblockEl.hidden = true;
  } else {
    composerWrapEl.hidden = false;
    blockedBannerEl.hidden = true;
  }

  renderMessages(conv);
  renderTypingBar();
  renderReplyPreview();
}

function renderMessages(conv) {
  const msgs = state.messages[conv.id] || [];
  if (!msgs.length) {
    messagesListEl.innerHTML = `
      <div class="list-empty" style="margin-top:40px;">
        <strong>No messages yet</strong>
        Say hello with a message or pick an emoji below.
      </div>
    `;
    return;
  }

  let html = '';
  let lastDate = '';
  let prevSender = null;
  let prevTs = 0;

  msgs.forEach((msg) => {
    const dateLabel = formatDateLabel(msg.timestamp);
    if (dateLabel !== lastDate) {
      html += `<div class="date-divider"><span>${escapeHtml(dateLabel)}</span></div>`;
      lastDate = dateLabel;
      prevSender = null;
    }

    if (msg.system) {
      html += `<div class="sys-message">${escapeHtml(msg.text)}</div>`;
      prevSender = null;
      return;
    }

    const isOut = msg.senderId === state.currentUserId;
    const isGroupStart = prevSender !== msg.senderId || msg.timestamp - prevTs > 5 * 60 * 1000;
    const senderUser = state.users[msg.senderId];
    const senderName = getDisplayName(msg.senderId, conv);
    const emojiOnly = !msg.deleted && isEmojiOnly(msg.text);

    // Reply quote
    let replyHtml = '';
    if (msg.replyTo && !msg.deleted) {
      const rName =
        msg.replyTo.senderId === state.currentUserId
          ? 'You'
          : getDisplayName(msg.replyTo.senderId, conv);
      replyHtml = `
        <span class="msg-reply-quote">
          <strong>${escapeHtml(rName)}</strong>
          <span>${escapeHtml(msg.replyTo.text)}</span>
        </span>
      `;
    }

    // Reactions
    const reactionEntries = Object.entries(msg.reactions || {}).filter(
      ([, arr]) => Array.isArray(arr) && arr.length > 0
    );
    const reactionsHtml =
      !msg.deleted && reactionEntries.length
        ? `<div class="msg-reactions">
            ${reactionEntries
              .map(([emoji, users]) => {
                const mine = users.includes(state.currentUserId);
                const who = users
                  .map((id) => (id === state.currentUserId ? 'You' : getDisplayName(id, conv)))
                  .join(', ');
                return `<button type="button" class="reaction-chip ${mine ? 'is-mine' : ''}" data-toggle-reaction="${escapeHtml(emoji)}" data-msg-id="${escapeHtml(msg.id)}" title="${escapeHtml(who)}">${escapeHtml(emoji)} <span>${users.length}</span></button>`;
              })
              .join('')}
          </div>`
        : '';

    const actionsHtml = !msg.deleted
      ? `<div class="msg-actions">
          <button type="button" class="msg-action-btn" data-open-react="${escapeHtml(msg.id)}" aria-label="React" title="Add reaction">😊</button>
          <button type="button" class="msg-action-btn" data-reply-msg="${escapeHtml(msg.id)}" aria-label="Reply" title="Reply">↩</button>
          ${
            isOut
              ? `<button type="button" class="msg-action-btn" data-delete-msg="${escapeHtml(msg.id)}" aria-label="Delete message" title="Delete">✕</button>`
              : ''
          }
        </div>`
      : '';

    const avatarSlot =
      !isOut && conv.type === 'group'
        ? `<div class="msg-avatar-slot">${isGroupStart ? renderAvatarHtml(senderUser, 'avatar-xs') : ''}</div>`
        : '';

    const senderLabel =
      !isOut && conv.type === 'group' && isGroupStart
        ? `<div class="msg-sender-name">${escapeHtml(senderName)}</div>`
        : '';

    html += `
      <div class="msg-row ${isOut ? 'is-out' : 'is-in'} ${isGroupStart ? 'is-group-start' : ''}" data-msg-row="${escapeHtml(msg.id)}">
        ${avatarSlot}
        <div class="msg-column">
          ${senderLabel}
          <div class="msg-bubble-wrap">
            <div class="msg-bubble ${emojiOnly ? 'is-emoji-only' : ''} ${msg.deleted ? 'is-deleted' : ''}">
              ${replyHtml}
              ${escapeHtml(msg.deleted ? 'This message was deleted' : msg.text)}
            </div>
            ${actionsHtml}
          </div>
          ${reactionsHtml}
          <div class="msg-meta">${escapeHtml(formatTime(msg.timestamp))}</div>
        </div>
      </div>
    `;

    prevSender = msg.senderId;
    prevTs = msg.timestamp;
  });

  messagesListEl.innerHTML = html;
  messagesViewportEl.scrollTop = messagesViewportEl.scrollHeight;
}

function renderTypingBar() {
  const convId = ui.activeConvId;
  if (!convId || !ui.typingUsers[convId]) {
    typingBarEl.hidden = true;
    return;
  }
  const conv = state.conversations[convId];
  const now = Date.now();
  const active = Object.entries(ui.typingUsers[convId])
    .filter(([uidKey, exp]) => exp > now && uidKey !== state.currentUserId)
    .map(([uidKey]) => getDisplayName(uidKey, conv));

  if (!active.length) {
    typingBarEl.hidden = true;
    return;
  }
  typingBarEl.hidden = false;
  typingBarEl.textContent =
    active.length === 1 ? `${active[0]} is typing…` : `${active.join(', ')} are typing…`;
}

function renderReplyPreview() {
  if (!ui.replyTo || !ui.activeConvId) {
    replyPreviewEl.hidden = true;
    return;
  }
  const conv = state.conversations[ui.activeConvId];
  replyPreviewEl.hidden = false;
  replyPreviewAuthorEl.textContent =
    ui.replyTo.senderId === state.currentUserId
      ? 'Replying to yourself'
      : `Replying to ${getDisplayName(ui.replyTo.senderId, conv)}`;
  replyPreviewTextEl.textContent = ui.replyTo.text;
}

/* ==========================================================================
   Rendering — Right Info Drawer
   ========================================================================== */
function openDrawer() {
  ui.drawerOpen = true;
  infoDrawerEl.hidden = false;
  appEl.classList.add('drawer-open');
  if (window.innerWidth <= 1180) {
    drawerBackdropEl.hidden = false;
  }
  renderDrawer();
}

function closeDrawer() {
  ui.drawerOpen = false;
  infoDrawerEl.hidden = true;
  drawerBackdropEl.hidden = true;
  appEl.classList.remove('drawer-open');
}

function renderDrawer() {
  if (!ui.drawerOpen) return;
  const conv = ui.activeConvId ? state.conversations[ui.activeConvId] : null;
  if (!conv) {
    closeDrawer();
    return;
  }

  if (conv.type === 'direct') {
    const partner = getDirectPartner(conv);
    if (!partner) return;
    drawerTitleEl.textContent = 'Contact Details';
    const nick = conv.nicknames?.[partner.id] || '';
    const blocked = isBlockedByMe(partner.id);
    const friend = isFriend(partner.id);

    drawerBodyEl.innerHTML = `
      <div class="drawer-profile">
        ${renderAvatarHtml(partner, 'avatar-xl')}
        <h3 class="drawer-name">${escapeHtml(nick || partner.name)}</h3>
        <div class="drawer-sub">${nick ? `${escapeHtml(partner.name)} · ` : ''}@${escapeHtml(partner.username)} · ${escapeHtml(partner.status || 'Available')}</div>
        <p class="drawer-bio">${escapeHtml(partner.bio || 'No bio added yet.')}</p>
      </div>

      <div class="drawer-section">
        <div class="drawer-section-head">
          <h4 class="drawer-section-title">Custom Nickname</h4>
        </div>
        <p class="form-hint" style="margin:0 0 10px;">
          ${nick ? `Current nickname: <strong>${escapeHtml(nick)}</strong>` : 'Set a personal nickname visible in this chat.'}
        </p>
        <div class="drawer-action-list">
          <button type="button" class="btn-secondary btn-block" data-action="edit-nickname" data-conv-id="${escapeHtml(conv.id)}" data-user-id="${escapeHtml(partner.id)}">
            ${nick ? 'Change Nickname' : 'Set Nickname'}
          </button>
        </div>
      </div>

      <div class="drawer-section">
        <div class="drawer-section-head">
          <h4 class="drawer-section-title">Privacy & Friendship</h4>
        </div>
        <div class="drawer-action-list">
          ${
            friend
              ? `<button type="button" class="btn-secondary btn-block" data-action="unfriend-user" data-user-id="${escapeHtml(partner.id)}">Remove Friend</button>`
              : !blocked && !hasBlockedMe(partner.id)
              ? `<button type="button" class="btn-primary btn-block" data-action="send-req" data-user-id="${escapeHtml(partner.id)}">Add Friend</button>`
              : ''
          }
          ${
            blocked
              ? `<button type="button" class="btn-secondary btn-block" data-action="unblock-user" data-user-id="${escapeHtml(partner.id)}">Unblock User</button>`
              : `<button type="button" class="btn-danger btn-block" data-action="block-user" data-user-id="${escapeHtml(partner.id)}">Block User</button>`
          }
        </div>
      </div>
    `;
    return;
  }

  // Group Info Drawer
  drawerTitleEl.textContent = 'Group Details';
  const isAdmin = conv.adminId === state.currentUserId;

  drawerBodyEl.innerHTML = `
    <div class="drawer-profile">
      ${renderAvatarHtml({ name: conv.name, avatarColor: conv.avatarColor, avatarEmoji: conv.avatarEmoji }, 'avatar-xl', true)}
      <h3 class="drawer-name">${escapeHtml(conv.name)}</h3>
      <div class="drawer-sub">Group · ${conv.members.length} members</div>
      <p class="drawer-bio">${escapeHtml(conv.description || 'No group description.')}</p>
      ${
        isAdmin
          ? `<button type="button" class="btn-secondary btn-sm" style="margin-top:12px;" data-action="edit-group" data-conv-id="${escapeHtml(conv.id)}">Edit Group</button>`
          : ''
      }
    </div>

    <div class="drawer-section">
      <div class="drawer-section-head">
        <h4 class="drawer-section-title">Members (${conv.members.length})</h4>
        <button type="button" class="btn-ghost btn-sm" data-action="add-member" data-conv-id="${escapeHtml(conv.id)}">+ Add</button>
      </div>
      <div>
        ${conv.members
          .map((memberId) => {
            const u = state.users[memberId];
            if (!u) return '';
            const nick = conv.nicknames?.[memberId] || '';
            const display = nick || u.name;
            const roleLabel = memberId === conv.adminId ? 'Admin' : memberId === state.currentUserId ? 'You' : `@${u.username}`;
            return `
              <div class="member-row">
                ${renderAvatarHtml(u, 'avatar-sm')}
                <div class="member-info">
                  <div class="member-name">${escapeHtml(display)}</div>
                  <div class="member-meta">${nick ? `${escapeHtml(u.name)} · ` : ''}${escapeHtml(roleLabel)}</div>
                </div>
                <button type="button" class="icon-btn icon-btn-sm" title="Set nickname" aria-label="Set nickname for ${escapeHtml(u.name)}" data-action="edit-nickname" data-conv-id="${escapeHtml(conv.id)}" data-user-id="${escapeHtml(memberId)}">
                  <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 1 1 3 3L7 19l-4 1 1-4Z"/></svg>
                </button>
                ${
                  isAdmin && memberId !== state.currentUserId
                    ? `<button type="button" class="icon-btn icon-btn-sm" title="Remove member" aria-label="Remove ${escapeHtml(u.name)}" data-action="remove-member" data-conv-id="${escapeHtml(conv.id)}" data-user-id="${escapeHtml(memberId)}">
                        <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="var(--danger)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18M6 6l12 12"/></svg>
                      </button>`
                    : ''
                }
              </div>
            `;
          })
          .join('')}
      </div>
    </div>

    <div class="drawer-section">
      <button type="button" class="btn-danger btn-block" data-action="leave-group" data-conv-id="${escapeHtml(conv.id)}">
        Leave Group
      </button>
    </div>
  `;
}

/* ==========================================================================
   Rendering — Emoji Picker
   ========================================================================== */
function renderEmojiPicker() {
  const categories = [
    { id: 'recent', icon: '🕒', label: 'Recent', items: (state.recentEmojis || []).map((e) => [e, 'recent']) },
    ...EMOJI_DATA,
  ];

  emojiCategoriesEl.innerHTML = categories
    .map(
      (cat) => `
        <button
          type="button"
          class="emoji-cat-btn ${ui.emojiCategory === cat.id && !ui.emojiSearch ? 'is-active' : ''}"
          data-emoji-cat="${cat.id}"
          title="${escapeHtml(cat.label)}"
          aria-label="${escapeHtml(cat.label)}"
        >${cat.icon}</button>
      `
    )
    .join('');

  const q = ui.emojiSearch.trim().toLowerCase();
  let items = [];
  if (q) {
    const seen = new Set();
    for (const cat of EMOJI_DATA) {
      for (const [ch, kw] of cat.items) {
        if ((kw.toLowerCase().includes(q) || ch.includes(q)) && !seen.has(ch)) {
          seen.add(ch);
          items.push(ch);
        }
      }
    }
  } else {
    const active = categories.find((c) => c.id === ui.emojiCategory) || categories[1];
    items = active.items.map(([ch]) => ch);
  }

  if (!items.length) {
    emojiGridEl.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:18px;color:var(--text-muted);font-size:12.5px;">No matching emojis</div>`;
    return;
  }

  emojiGridEl.innerHTML = items
    .map(
      (em) => `<button type="button" class="emoji-cell" data-insert-emoji="${escapeHtml(em)}" aria-label="${escapeHtml(em)}">${escapeHtml(em)}</button>`
    )
    .join('');
}

function insertEmojiAtCursor(emoji) {
  const start = messageInputEl.selectionStart ?? messageInputEl.value.length;
  const end = messageInputEl.selectionEnd ?? messageInputEl.value.length;
  const before = messageInputEl.value.slice(0, start);
  const after = messageInputEl.value.slice(end);
  messageInputEl.value = before + emoji + after;
  const pos = start + emoji.length;
  messageInputEl.focus();
  messageInputEl.setSelectionRange(pos, pos);
  autoResizeComposer();

  // Save to recent
  const recent = (state.recentEmojis || []).filter((e) => e !== emoji);
  recent.unshift(emoji);
  state.recentEmojis = recent.slice(0, 16);
  saveState(false);
}

/* ==========================================================================
   Core Actions — Messaging, Friends, Groups, Nicknames, Blocking
   ========================================================================== */
function openConversation(convId) {
  if (!state.conversations[convId]) return;
  ui.activeConvId = convId;
  ui.activeTab = 'chats';
  ui.replyTo = null;
  ui.emojiOpen = false;
  emojiPopoverEl.hidden = true;
  btnEmojiToggleEl.setAttribute('aria-expanded', 'false');
  appEl.dataset.mobileView = 'chat';
  renderAll();
  setTimeout(() => {
    if (window.innerWidth >= 768) messageInputEl.focus();
  }, 60);
}

function startDirectChat(userId) {
  const me = currentUser();
  if (!state.users[userId] || userId === me.id) return;
  const convId = getDirectConvId(me.id, userId);
  if (!state.conversations[convId]) {
    state.conversations[convId] = {
      id: convId,
      type: 'direct',
      members: [me.id, userId],
      nicknames: {},
      createdAt: Date.now(),
      lastReadBy: { [me.id]: Date.now() },
    };
    state.messages[convId] = [];
    saveState();
  }
  openConversation(convId);
}

function sendMessage(text) {
  const trimmed = String(text || '').trim();
  if (!trimmed || !ui.activeConvId) return;
  const conv = state.conversations[ui.activeConvId];
  if (!conv) return;

  if (conv.type === 'direct') {
    const partner = getDirectPartner(conv);
    if (partner && (isBlockedByMe(partner.id) || hasBlockedMe(partner.id))) {
      showToast('Messaging is unavailable while blocked.');
      return;
    }
  }

  if (!state.messages[conv.id]) state.messages[conv.id] = [];
  const msg = {
    id: uid('msg'),
    senderId: state.currentUserId,
    text: trimmed.slice(0, 2000),
    timestamp: Date.now(),
    reactions: {},
    replyTo: ui.replyTo
      ? { id: ui.replyTo.id, senderId: ui.replyTo.senderId, text: ui.replyTo.text.slice(0, 120) }
      : null,
    system: false,
    deleted: false,
  };
  state.messages[conv.id].push(msg);
  if (!conv.lastReadBy) conv.lastReadBy = {};
  conv.lastReadBy[state.currentUserId] = msg.timestamp;
  ui.replyTo = null;
  saveState();
  renderConversationList();
  renderActiveChat();
  renderNavAndBadges();
}

function toggleReaction(msgId, emoji) {
  const convId = ui.activeConvId;
  const msgs = state.messages[convId] || [];
  const msg = msgs.find((m) => m.id === msgId);
  if (!msg || msg.deleted) return;
  if (!msg.reactions) msg.reactions = {};
  if (!Array.isArray(msg.reactions[emoji])) msg.reactions[emoji] = [];
  const idx = msg.reactions[emoji].indexOf(state.currentUserId);
  if (idx >= 0) {
    msg.reactions[emoji].splice(idx, 1);
    if (msg.reactions[emoji].length === 0) delete msg.reactions[emoji];
  } else {
    msg.reactions[emoji].push(state.currentUserId);
  }
  saveState();
  renderActiveChat();
}

function deleteMessage(msgId) {
  const convId = ui.activeConvId;
  const msgs = state.messages[convId] || [];
  const msg = msgs.find((m) => m.id === msgId);
  if (!msg || msg.senderId !== state.currentUserId) return;
  msg.deleted = true;
  msg.text = '';
  msg.reactions = {};
  saveState();
  renderActiveChat();
  renderConversationList();
  showToast('Message removed.');
}

function sendFriendRequest(targetId) {
  const me = currentUser();
  if (!state.users[targetId] || targetId === me.id) return;
  if (isBlockedByMe(targetId) || hasBlockedMe(targetId)) {
    showToast('Cannot send friend request to a blocked user.');
    return;
  }
  if (isFriend(targetId)) {
    showToast('Already friends.');
    return;
  }
  const existing = state.friendRequests.find(
    (r) => (r.from === me.id && r.to === targetId) || (r.from === targetId && r.to === me.id)
  );
  if (existing) {
    showToast('A friend request already exists.');
    return;
  }
  state.friendRequests.push({
    id: uid('fr'),
    from: me.id,
    to: targetId,
    createdAt: Date.now(),
  });
  saveState();
  renderAll();
  showToast(`Friend request sent to ${state.users[targetId].name}.`);
}

function acceptFriendRequest(reqId) {
  const req = state.friendRequests.find((r) => r.id === reqId);
  if (!req || req.to !== state.currentUserId) return;
  const me = currentUser();
  const other = state.users[req.from];
  if (!other) return;

  if (!me.friends.includes(other.id)) me.friends.push(other.id);
  if (!other.friends.includes(me.id)) other.friends.push(me.id);
  state.friendRequests = state.friendRequests.filter((r) => r.id !== reqId);

  const dmId = getDirectConvId(me.id, other.id);
  if (!state.conversations[dmId]) {
    state.conversations[dmId] = {
      id: dmId,
      type: 'direct',
      members: [me.id, other.id],
      nicknames: {},
      createdAt: Date.now(),
      lastReadBy: { [me.id]: Date.now() },
    };
    state.messages[dmId] = [];
    addSystemMessage(dmId, `${me.name} and ${other.name} are now friends. Say hi!`);
  }
  saveState();
  renderAll();
  showToast(`You are now friends with ${other.name}.`);
}

function declineOrCancelRequest(reqId, message) {
  state.friendRequests = state.friendRequests.filter((r) => r.id !== reqId);
  saveState();
  renderAll();
  showToast(message);
}

function unfriendUser(userId) {
  const other = state.users[userId];
  if (!other) return;
  openConfirmModal(
    'Remove Friend',
    `Remove ${other.name} from your friends list?`,
    'Remove',
    true,
    () => {
      const me = currentUser();
      me.friends = me.friends.filter((id) => id !== userId);
      other.friends = other.friends.filter((id) => id !== me.id);
      saveState();
      renderAll();
      showToast(`${other.name} was removed from friends.`);
    }
  );
}

function blockUser(userId) {
  const other = state.users[userId];
  if (!other) return;
  openConfirmModal(
    'Block User',
    `Block ${other.name}? They will not be able to message you or send friend requests.`,
    'Block',
    true,
    () => {
      const me = currentUser();
      if (!me.blocked.includes(userId)) me.blocked.push(userId);
      // Cancel pending friend requests between both users
      state.friendRequests = state.friendRequests.filter(
        (r) => !((r.from === me.id && r.to === userId) || (r.from === userId && r.to === me.id))
      );
      saveState();
      renderAll();
      showToast(`${other.name} has been blocked.`);
    }
  );
}

function unblockUser(userId) {
  const me = currentUser();
  const other = state.users[userId];
  me.blocked = me.blocked.filter((id) => id !== userId);
  saveState();
  renderAll();
  showToast(`${other ? other.name : 'User'} unblocked.`);
}

/* ==========================================================================
   Modals (Group, Edit Group, Add Member, Nickname, Account Switch, Confirm)
   ========================================================================== */
let modalCleanup = null;

function openModal(title, htmlContent) {
  modalTitleEl.textContent = title;
  modalBodyEl.innerHTML = htmlContent;
  modalBackdropEl.hidden = false;
  const firstInput = modalBodyEl.querySelector('input, textarea, select, button');
  if (firstInput) setTimeout(() => firstInput.focus(), 40);
}

function closeModal() {
  modalBackdropEl.hidden = true;
  modalBodyEl.innerHTML = '';
  if (typeof modalCleanup === 'function') {
    modalCleanup();
    modalCleanup = null;
  }
}

function openConfirmModal(title, message, confirmText, danger, onConfirm) {
  openModal(
    title,
    `
      <p style="margin:0;color:var(--text-secondary);font-size:14px;">${escapeHtml(message)}</p>
      <div class="modal-footer">
        <button type="button" class="btn-secondary" id="modal-cancel">Cancel</button>
        <button type="button" class="${danger ? 'btn-danger' : 'btn-primary'}" id="modal-confirm">${escapeHtml(confirmText)}</button>
      </div>
    `
  );
  modalBodyEl.querySelector('#modal-cancel').onclick = closeModal;
  modalBodyEl.querySelector('#modal-confirm').onclick = () => {
    closeModal();
    onConfirm();
  };
}

function openNicknameModal(convId, userId) {
  const conv = state.conversations[convId];
  const user = state.users[userId];
  if (!conv || !user) return;
  const currentNick = (conv.nicknames && conv.nicknames[userId]) || '';

  openModal(
    'Set Nickname',
    `
      <form id="modal-nick-form" autocomplete="off">
        <div class="form-group">
          <label class="form-label" for="nick-input">Nickname for ${escapeHtml(user.name)}</label>
          <input type="text" id="nick-input" class="form-input" maxlength="32" value="${escapeHtml(currentNick)}" placeholder="Enter a nickname (or leave blank to reset)" />
          <div class="form-hint">Original name: ${escapeHtml(user.name)} (@${escapeHtml(user.username)})</div>
        </div>
        <div class="modal-footer">
          ${currentNick ? `<button type="button" class="btn-ghost" id="btn-clear-nick" style="margin-right:auto;">Reset</button>` : ''}
          <button type="button" class="btn-secondary" id="modal-cancel">Cancel</button>
          <button type="submit" class="btn-primary">Save</button>
        </div>
      </form>
    `
  );

  const saveNick = (val) => {
    if (!conv.nicknames) conv.nicknames = {};
    const trimmed = val.trim().slice(0, 32);
    const meName = currentUser().name;
    if (trimmed) {
      conv.nicknames[userId] = trimmed;
      addSystemMessage(
        convId,
        `${meName} set ${userId === state.currentUserId ? 'their own' : `${user.name}'s`} nickname to "${trimmed}".`
      );
      showToast(`Nickname saved: ${trimmed}`);
    } else if (conv.nicknames[userId]) {
      delete conv.nicknames[userId];
      addSystemMessage(
        convId,
        `${meName} cleared ${userId === state.currentUserId ? 'their' : `${user.name}'s`} nickname.`
      );
      showToast('Nickname cleared.');
    }
    saveState();
    closeModal();
    renderAll();
  };

  modalBodyEl.querySelector('#modal-cancel').onclick = closeModal;
  const clearBtn = modalBodyEl.querySelector('#btn-clear-nick');
  if (clearBtn) clearBtn.onclick = () => saveNick('');
  modalBodyEl.querySelector('#modal-nick-form').onsubmit = (e) => {
    e.preventDefault();
    saveNick(modalBodyEl.querySelector('#nick-input').value);
  };
}

function openCreateGroupModal() {
  const me = currentUser();
  const candidates = Object.values(state.users).filter(
    (u) => u.id !== me.id && !isBlockedByMe(u.id) && !hasBlockedMe(u.id)
  );
  let selectedEmoji = GROUP_EMOJIS[0];
  let selectedColor = AVATAR_COLORS[2];

  openModal(
    'Create New Group',
    `
      <form id="modal-group-form" autocomplete="off">
        <div class="form-group">
          <label class="form-label" for="grp-name">Group name</label>
          <input type="text" id="grp-name" class="form-input" maxlength="40" required placeholder="e.g. Weekend Squad" />
        </div>
        <div class="form-group">
          <label class="form-label" for="grp-desc">Description (optional)</label>
          <input type="text" id="grp-desc" class="form-input" maxlength="100" placeholder="What is this group about?" />
        </div>
        <div class="form-group">
          <span class="form-label">Group icon</span>
          <div class="avatar-emoji-grid" id="grp-emoji-grid">
            ${GROUP_EMOJIS.map(
              (em, idx) => `<button type="button" class="avatar-emoji-btn ${idx === 0 ? 'is-selected' : ''}" data-pick-grp-emoji="${escapeHtml(em)}">${em}</button>`
            ).join('')}
          </div>
        </div>
        <div class="form-group">
          <span class="form-label">Group color</span>
          <div class="swatch-grid" id="grp-color-grid">
            ${AVATAR_COLORS.slice(0, 6)
              .map(
                (col, idx) => `<button type="button" class="swatch-btn ${idx === 2 ? 'is-selected' : ''}" style="background:${col}" data-pick-grp-color="${col}" aria-label="Select color"></button>`
              )
              .join('')}
          </div>
        </div>
        <div class="form-group">
          <span class="form-label">Select members</span>
          <div class="check-list">
            ${
              candidates.length
                ? candidates
                    .map(
                      (u) => `
                        <label class="check-row">
                          <input type="checkbox" name="grp-member" value="${escapeHtml(u.id)}" ${isFriend(u.id) ? 'checked' : ''} />
                          ${renderAvatarHtml(u, 'avatar-xs')}
                          <span style="font-size:13.5px;font-weight:500;">${escapeHtml(u.name)} <span style="color:var(--text-muted);font-weight:400;">@${escapeHtml(u.username)}</span></span>
                        </label>
                      `
                    )
                    .join('')
                : `<div style="padding:10px;color:var(--text-muted);font-size:13px;">No available users to add.</div>`
            }
          </div>
        </div>
        <div class="modal-footer">
          <button type="button" class="btn-secondary" id="modal-cancel">Cancel</button>
          <button type="submit" class="btn-primary">Create Group</button>
        </div>
      </form>
    `
  );

  modalBodyEl.querySelectorAll('[data-pick-grp-emoji]').forEach((btn) => {
    btn.onclick = () => {
      selectedEmoji = btn.dataset.pickGrpEmoji;
      modalBodyEl.querySelectorAll('[data-pick-grp-emoji]').forEach((b) => b.classList.remove('is-selected'));
      btn.classList.add('is-selected');
    };
  });
  modalBodyEl.querySelectorAll('[data-pick-grp-color]').forEach((btn) => {
    btn.onclick = () => {
      selectedColor = btn.dataset.pickGrpColor;
      modalBodyEl.querySelectorAll('[data-pick-grp-color]').forEach((b) => b.classList.remove('is-selected'));
      btn.classList.add('is-selected');
    };
  });

  modalBodyEl.querySelector('#modal-cancel').onclick = closeModal;
  modalBodyEl.querySelector('#modal-group-form').onsubmit = (e) => {
    e.preventDefault();
    const name = modalBodyEl.querySelector('#grp-name').value.trim();
    const desc = modalBodyEl.querySelector('#grp-desc').value.trim();
    const checked = Array.from(modalBodyEl.querySelectorAll('input[name="grp-member"]:checked')).map(
      (i) => i.value
    );
    if (!name) return;

    const convId = uid('grp');
    const members = Array.from(new Set([me.id, ...checked]));
    state.conversations[convId] = {
      id: convId,
      type: 'group',
      name: name.slice(0, 40),
      description: desc.slice(0, 100),
      avatarEmoji: selectedEmoji,
      avatarColor: selectedColor,
      adminId: me.id,
      members,
      nicknames: {},
      createdAt: Date.now(),
      lastReadBy: { [me.id]: Date.now() },
    };
    state.messages[convId] = [];
    addSystemMessage(convId, `${me.name} created the group "${name}".`);
    saveState();
    closeModal();
    openConversation(convId);
    showToast(`Group "${name}" created.`);
  };
}

function openEditGroupModal(convId) {
  const conv = state.conversations[convId];
  if (!conv || conv.type !== 'group') return;
  let selectedEmoji = conv.avatarEmoji || GROUP_EMOJIS[0];
  let selectedColor = conv.avatarColor || AVATAR_COLORS[2];

  openModal(
    'Edit Group',
    `
      <form id="modal-edit-grp" autocomplete="off">
        <div class="form-group">
          <label class="form-label" for="egrp-name">Group name</label>
          <input type="text" id="egrp-name" class="form-input" maxlength="40" required value="${escapeHtml(conv.name)}" />
        </div>
        <div class="form-group">
          <label class="form-label" for="egrp-desc">Description</label>
          <input type="text" id="egrp-desc" class="form-input" maxlength="100" value="${escapeHtml(conv.description || '')}" />
        </div>
        <div class="form-group">
          <span class="form-label">Group icon</span>
          <div class="avatar-emoji-grid">
            ${GROUP_EMOJIS.map(
              (em) => `<button type="button" class="avatar-emoji-btn ${em === selectedEmoji ? 'is-selected' : ''}" data-pick-egrp-emoji="${escapeHtml(em)}">${em}</button>`
            ).join('')}
          </div>
        </div>
        <div class="form-group">
          <span class="form-label">Group color</span>
          <div class="swatch-grid">
            ${AVATAR_COLORS.slice(0, 6)
              .map(
                (col) => `<button type="button" class="swatch-btn ${col === selectedColor ? 'is-selected' : ''}" style="background:${col}" data-pick-egrp-color="${col}" aria-label="Select color"></button>`
              )
              .join('')}
          </div>
        </div>
        <div class="modal-footer">
          <button type="button" class="btn-secondary" id="modal-cancel">Cancel</button>
          <button type="submit" class="btn-primary">Save Changes</button>
        </div>
      </form>
    `
  );

  modalBodyEl.querySelectorAll('[data-pick-egrp-emoji]').forEach((btn) => {
    btn.onclick = () => {
      selectedEmoji = btn.dataset.pickEgrpEmoji;
      modalBodyEl.querySelectorAll('[data-pick-egrp-emoji]').forEach((b) => b.classList.remove('is-selected'));
      btn.classList.add('is-selected');
    };
  });
  modalBodyEl.querySelectorAll('[data-pick-egrp-color]').forEach((btn) => {
    btn.onclick = () => {
      selectedColor = btn.dataset.pickEgrpColor;
      modalBodyEl.querySelectorAll('[data-pick-egrp-color]').forEach((b) => b.classList.remove('is-selected'));
      btn.classList.add('is-selected');
    };
  });

  modalBodyEl.querySelector('#modal-cancel').onclick = closeModal;
  modalBodyEl.querySelector('#modal-edit-grp').onsubmit = (e) => {
    e.preventDefault();
    const name = modalBodyEl.querySelector('#egrp-name').value.trim();
    const desc = modalBodyEl.querySelector('#egrp-desc').value.trim();
    if (!name) return;
    conv.name = name.slice(0, 40);
    conv.description = desc.slice(0, 100);
    conv.avatarEmoji = selectedEmoji;
    conv.avatarColor = selectedColor;
    addSystemMessage(convId, `${currentUser().name} updated group details.`);
    saveState();
    closeModal();
    renderAll();
    showToast('Group updated.');
  };
}

function openAddMemberModal(convId) {
  const conv = state.conversations[convId];
  if (!conv || conv.type !== 'group') return;
  const available = Object.values(state.users).filter(
    (u) => !conv.members.includes(u.id) && !isBlockedByMe(u.id) && !hasBlockedMe(u.id)
  );

  if (!available.length) {
    openModal(
      'Add Members',
      `
        <p style="margin:0;color:var(--text-secondary);font-size:14px;">Everyone available is already in this group.</p>
        <div class="modal-footer">
          <button type="button" class="btn-primary" id="modal-cancel">Done</button>
        </div>
      `
    );
    modalBodyEl.querySelector('#modal-cancel').onclick = closeModal;
    return;
  }

  openModal(
    'Add Members',
    `
      <form id="modal-add-members">
        <div class="check-list">
          ${available
            .map(
              (u) => `
                <label class="check-row">
                  <input type="checkbox" name="add-m" value="${escapeHtml(u.id)}" />
                  ${renderAvatarHtml(u, 'avatar-xs')}
                  <span style="font-size:13.5px;font-weight:500;">${escapeHtml(u.name)} <span style="color:var(--text-muted);font-weight:400;">@${escapeHtml(u.username)}</span></span>
                </label>
              `
            )
            .join('')}
        </div>
        <div class="modal-footer">
          <button type="button" class="btn-secondary" id="modal-cancel">Cancel</button>
          <button type="submit" class="btn-primary">Add Selected</button>
        </div>
      </form>
    `
  );

  modalBodyEl.querySelector('#modal-cancel').onclick = closeModal;
  modalBodyEl.querySelector('#modal-add-members').onsubmit = (e) => {
    e.preventDefault();
    const picked = Array.from(modalBodyEl.querySelectorAll('input[name="add-m"]:checked')).map(
      (i) => i.value
    );
    if (!picked.length) return;
    const names = [];
    picked.forEach((id) => {
      if (!conv.members.includes(id)) {
        conv.members.push(id);
        names.push(state.users[id].name);
      }
    });
    if (names.length) {
      addSystemMessage(convId, `${currentUser().name} added ${names.join(', ')} to the group.`);
      saveState();
      renderAll();
      showToast(`Added ${names.join(', ')}.`);
    }
    closeModal();
  };
}

function openAccountSwitcherModal() {
  const users = Object.values(state.users);
  openModal(
    'Switch or Create Account',
    `
      <p style="margin:0 0 12px;font-size:13px;color:var(--text-secondary);">
        Open two browser tabs with different accounts to test real-time messaging, friend requests, and blocking live.
      </p>
      <div style="max-height:240px;overflow-y:auto;margin-bottom:14px;">
        ${users
          .map(
            (u) => `
              <button type="button" class="account-row ${u.id === state.currentUserId ? 'is-current' : ''}" data-switch-user="${escapeHtml(u.id)}">
                ${renderAvatarHtml(u, 'avatar-sm')}
                <span class="person-info">
                  <span class="person-name" style="display:block;">${escapeHtml(u.name)}</span>
                  <span class="person-meta" style="display:block;">@${escapeHtml(u.username)}${u.id === state.currentUserId ? ' · Active' : ''}</span>
                </span>
              </button>
            `
          )
          .join('')}
      </div>
      <hr class="profile-divider" style="margin:12px 0;" />
      <form id="modal-new-account" autocomplete="off">
        <div class="form-group">
          <label class="form-label" for="new-acc-name">Create new account</label>
          <input type="text" id="new-acc-name" class="form-input" maxlength="40" required placeholder="Full name" />
        </div>
        <div class="form-group">
          <input type="text" id="new-acc-user" class="form-input" maxlength="24" required placeholder="username (e.g. farhan)" />
          <div class="form-error" id="new-acc-err" hidden></div>
        </div>
        <div class="modal-footer">
          <button type="button" class="btn-secondary" id="modal-cancel">Close</button>
          <button type="submit" class="btn-primary">Create & Switch</button>
        </div>
      </form>
    `
  );

  modalBodyEl.querySelectorAll('[data-switch-user]').forEach((btn) => {
    btn.onclick = () => {
      const targetId = btn.dataset.switchUser;
      if (state.users[targetId]) {
        state.currentUserId = targetId;
        ui.replyTo = null;
        // Select first available conversation for that user
        const availableConv = Object.values(state.conversations).find((c) =>
          c.members.includes(targetId)
        );
        ui.activeConvId = availableConv ? availableConv.id : null;
        closeModal();
        saveState(false);
        renderAll();
        showToast(`Signed in as ${state.users[targetId].name}`);
      }
    };
  });

  modalBodyEl.querySelector('#modal-cancel').onclick = closeModal;
  modalBodyEl.querySelector('#modal-new-account').onsubmit = (e) => {
    e.preventDefault();
    const errEl = modalBodyEl.querySelector('#new-acc-err');
    const name = modalBodyEl.querySelector('#new-acc-name').value.trim();
    const username = modalBodyEl.querySelector('#new-acc-user').value
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9_]/g, '');

    if (!name || username.length < 2) {
      errEl.textContent = 'Enter a name and a username (min 2 letters/numbers).';
      errEl.hidden = false;
      return;
    }
    const taken = Object.values(state.users).some((u) => u.username === username);
    if (taken) {
      errEl.textContent = 'That username is already taken.';
      errEl.hidden = false;
      return;
    }

    const id = uid('u');
    state.users[id] = {
      id,
      name,
      username,
      bio: 'New to Kotha.',
      status: 'Available',
      avatarColor: AVATAR_COLORS[Math.floor(Math.random() * AVATAR_COLORS.length)],
      avatarEmoji: '',
      avatarImage: '',
      friends: [],
      blocked: [],
    };
    state.currentUserId = id;
    ui.activeConvId = null;
    ui.activeTab = 'friends';
    ui.friendTab = 'discover';
    saveState();
    closeModal();
    renderAll();
    showToast(`Account created for ${name}!`);
  };
}

/* ==========================================================================
   Quick Reaction Floating Bar
   ========================================================================== */
function openReactionPicker(anchorEl, msgId) {
  ui.reactionTargetMsgId = msgId;
  reactionPickerEl.innerHTML = QUICK_REACTIONS.map(
    (em) => `<button type="button" class="reaction-pick-btn" data-quick-react="${em}" aria-label="React ${em}">${em}</button>`
  ).join('');
  reactionPickerEl.hidden = false;

  const rect = anchorEl.getBoundingClientRect();
  const pickerW = 240;
  let left = rect.left - pickerW / 2 + rect.width / 2;
  left = Math.max(12, Math.min(window.innerWidth - pickerW - 12, left));
  let top = rect.top - 52;
  if (top < 12) top = rect.bottom + 8;

  reactionPickerEl.style.left = `${left}px`;
  reactionPickerEl.style.top = `${top}px`;
}

function closeReactionPicker() {
  reactionPickerEl.hidden = true;
  ui.reactionTargetMsgId = null;
}

/* ==========================================================================
   Profile Photo Resize Helper
   ========================================================================== */
function resizeImageToDataUrl(file, maxSize = 180) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const ratio = Math.min(maxSize / img.width, maxSize / img.height, 1);
        const w = Math.max(1, Math.round(img.width * ratio));
        const h = Math.max(1, Math.round(img.height * ratio));
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, w, h);
        resolve(canvas.toDataURL('image/jpeg', 0.82));
      };
      img.onerror = reject;
      img.src = reader.result;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

function autoResizeComposer() {
  messageInputEl.style.height = 'auto';
  messageInputEl.style.height = `${Math.min(messageInputEl.scrollHeight, 132)}px`;
}

/* ==========================================================================
   Master Render
   ========================================================================== */
function renderAll() {
  applyAppearance();
  renderNavAndBadges();
  renderConversationList();
  renderFriendsPanel();
  renderProfilePanel();
  renderActiveChat();
  renderDrawer();
}

/* ==========================================================================
   Event Wiring (Delegated + Direct)
   ========================================================================== */
// Tab switching
document.querySelectorAll('[data-tab]').forEach((btn) => {
  btn.addEventListener('click', () => {
    ui.activeTab = btn.dataset.tab;
    appEl.dataset.mobileView = 'list';
    renderNavAndBadges();
    if (ui.activeTab === 'friends') renderFriendsPanel();
    if (ui.activeTab === 'profile') renderProfilePanel();
    if (ui.activeTab === 'chats') renderConversationList();
  });
});

// Theme toggles
document.getElementById('btn-theme-toggle').addEventListener('click', toggleTheme);
document.getElementById('btn-mobile-theme').addEventListener('click', toggleTheme);

// Account switch buttons
document.getElementById('btn-open-account-switcher').addEventListener('click', openAccountSwitcherModal);
document.getElementById('btn-switch-account-friends').addEventListener('click', openAccountSwitcherModal);
document.getElementById('btn-switch-account-profile').addEventListener('click', openAccountSwitcherModal);

// New Group buttons
document.getElementById('btn-new-group').addEventListener('click', openCreateGroupModal);
document.getElementById('btn-empty-new-group').addEventListener('click', openCreateGroupModal);

// Empty state Find Friends
document.getElementById('btn-empty-find-friends').addEventListener('click', () => {
  ui.activeTab = 'friends';
  ui.friendTab = 'discover';
  renderAll();
});

// Chat search & filter
document.getElementById('input-chat-search').addEventListener('input', (e) => {
  ui.chatSearch = e.target.value;
  renderConversationList();
});

document.querySelectorAll('[data-chat-filter]').forEach((btn) => {
  btn.addEventListener('click', () => {
    ui.chatFilter = btn.dataset.chatFilter;
    document.querySelectorAll('[data-chat-filter]').forEach((b) => {
      const active = b.dataset.chatFilter === ui.chatFilter;
      b.classList.toggle('is-active', active);
      b.setAttribute('aria-selected', String(active));
    });
    renderConversationList();
  });
});

// Conversation list click
convListEl.addEventListener('click', (e) => {
  const item = e.target.closest('[data-open-conv]');
  if (item) openConversation(item.dataset.openConv);
});

// Friends search & tabs
document.getElementById('input-friend-search').addEventListener('input', (e) => {
  ui.friendSearch = e.target.value;
  renderFriendsPanel();
});

document.querySelectorAll('[data-friend-tab]').forEach((btn) => {
  btn.addEventListener('click', () => {
    ui.friendTab = btn.dataset.friendTab;
    renderFriendsPanel();
  });
});

// Delegated actions for Friends panel & Info drawer
function handleActionClick(e) {
  const btn = e.target.closest('[data-action]');
  if (!btn) return;
  const { action, userId, reqId, convId } = btn.dataset;

  switch (action) {
    case 'msg-user':
      startDirectChat(userId);
      break;
    case 'nick-direct':
      startDirectChat(userId);
      openNicknameModal(getDirectConvId(state.currentUserId, userId), userId);
      break;
    case 'edit-nickname':
      openNicknameModal(convId, userId);
      break;
    case 'send-req':
      sendFriendRequest(userId);
      break;
    case 'accept-req':
      acceptFriendRequest(reqId);
      break;
    case 'decline-req':
      declineOrCancelRequest(reqId, 'Friend request declined.');
      break;
    case 'cancel-req':
      declineOrCancelRequest(reqId, 'Friend request cancelled.');
      break;
    case 'unfriend-user':
      unfriendUser(userId);
      break;
    case 'block-user':
      blockUser(userId);
      break;
    case 'unblock-user':
      unblockUser(userId);
      break;
    case 'edit-group':
      openEditGroupModal(convId);
      break;
    case 'add-member':
      openAddMemberModal(convId);
      break;
    case 'remove-member': {
      const conv = state.conversations[convId];
      const u = state.users[userId];
      if (!conv || !u) return;
      openConfirmModal(
        'Remove Member',
        `Remove ${u.name} from "${conv.name}"?`,
        'Remove',
        true,
        () => {
          conv.members = conv.members.filter((id) => id !== userId);
          addSystemMessage(convId, `${currentUser().name} removed ${u.name} from the group.`);
          saveState();
          renderAll();
          showToast(`${u.name} removed from group.`);
        }
      );
      break;
    }
    case 'leave-group': {
      const conv = state.conversations[convId];
      if (!conv) return;
      openConfirmModal(
        'Leave Group',
        `Leave "${conv.name}"?`,
        'Leave',
        true,
        () => {
          const me = currentUser();
          conv.members = conv.members.filter((id) => id !== me.id);
          addSystemMessage(convId, `${me.name} left the group.`);
          if (conv.adminId === me.id && conv.members.length > 0) {
            conv.adminId = conv.members[0];
          }
          if (ui.activeConvId === convId) ui.activeConvId = null;
          closeDrawer();
          saveState();
          renderAll();
          showToast(`You left "${conv.name}".`);
        }
      );
      break;
    }
  }
}

friendsListEl.addEventListener('click', handleActionClick);
drawerBodyEl.addEventListener('click', handleActionClick);

// Profile panel events
profileEditorEl.addEventListener('click', (e) => {
  const colorBtn = e.target.closest('[data-prof-color]');
  if (colorBtn) {
    currentUser().avatarColor = colorBtn.dataset.profColor;
    saveState();
    renderAll();
    return;
  }
  const emojiBtn = e.target.closest('[data-prof-emoji]');
  if (emojiBtn) {
    currentUser().avatarEmoji = emojiBtn.dataset.profEmoji;
    currentUser().avatarImage = '';
    saveState();
    renderAll();
    return;
  }
  const accentBtn = e.target.closest('[data-set-accent]');
  if (accentBtn) {
    state.accent = accentBtn.dataset.setAccent;
    applyAppearance();
    saveState();
    renderProfilePanel();
    return;
  }
  if (e.target.closest('#btn-remove-photo')) {
    currentUser().avatarImage = '';
    saveState();
    renderAll();
    return;
  }
  if (e.target.closest('#btn-prof-toggle-theme')) {
    toggleTheme();
    renderProfilePanel();
    return;
  }
  if (e.target.closest('#btn-reset-demo')) {
    openConfirmModal(
      'Reset Local Data',
      'Restore default conversations, friends, and settings? This clears all local changes.',
      'Reset',
      true,
      () => {
        state = createSeedState();
        ui.activeConvId = 'dm_nafis_sadia';
        ui.replyTo = null;
        closeDrawer();
        saveState();
        renderAll();
        showToast('Local data has been reset.');
      }
    );
  }
});

profileEditorEl.addEventListener('change', async (e) => {
  if (e.target.id === 'prof-photo-file' && e.target.files && e.target.files[0]) {
    try {
      const dataUrl = await resizeImageToDataUrl(e.target.files[0], 180);
      currentUser().avatarImage = dataUrl;
      saveState();
      renderAll();
      showToast('Profile photo updated.');
    } catch {
      showToast('Could not read that image file.');
    }
  }
});

profileEditorEl.addEventListener('submit', (e) => {
  if (e.target.id !== 'profile-form') return;
  e.preventDefault();
  const me = currentUser();
  const name = document.getElementById('prof-name').value.trim();
  const username = document
    .getElementById('prof-username')
    .value.trim()
    .toLowerCase()
    .replace(/[^a-z0-9_]/g, '');
  const bio = document.getElementById('prof-bio').value.trim();
  const status = document.getElementById('prof-status').value;

  if (!name || username.length < 2) {
    showToast('Please provide a valid name and username.');
    return;
  }
  const taken = Object.values(state.users).some((u) => u.id !== me.id && u.username === username);
  if (taken) {
    showToast('That username is already in use.');
    return;
  }

  me.name = name.slice(0, 40);
  me.username = username.slice(0, 24);
  me.bio = bio.slice(0, 160);
  me.status = status;
  saveState();
  renderAll();
  showToast('Profile saved.');
});

// Chat header controls
document.getElementById('btn-mobile-back').addEventListener('click', () => {
  appEl.dataset.mobileView = 'list';
  closeDrawer();
});

document.getElementById('btn-toggle-info').addEventListener('click', () => {
  if (ui.drawerOpen) closeDrawer();
  else openDrawer();
});
document.getElementById('btn-header-profile').addEventListener('click', openDrawer);
document.getElementById('btn-close-info').addEventListener('click', closeDrawer);
drawerBackdropEl.addEventListener('click', closeDrawer);

document.getElementById('btn-header-nickname').addEventListener('click', () => {
  const conv = ui.activeConvId ? state.conversations[ui.activeConvId] : null;
  if (!conv) return;
  if (conv.type === 'direct') {
    const partner = getDirectPartner(conv);
    if (partner) openNicknameModal(conv.id, partner.id);
  } else {
    openDrawer();
  }
});

// Banner unblock button
btnBannerUnblockEl.addEventListener('click', () => {
  const userId = btnBannerUnblockEl.dataset.userId;
  if (userId) unblockUser(userId);
});

// Messages stream delegation (react, reply, delete, toggle reaction chip)
messagesListEl.addEventListener('click', (e) => {
  const chip = e.target.closest('[data-toggle-reaction]');
  if (chip) {
    toggleReaction(chip.dataset.msgId, chip.dataset.toggleReaction);
    return;
  }
  const reactBtn = e.target.closest('[data-open-react]');
  if (reactBtn) {
    e.stopPropagation();
    openReactionPicker(reactBtn, reactBtn.dataset.openReact);
    return;
  }
  const replyBtn = e.target.closest('[data-reply-msg]');
  if (replyBtn) {
    const msgs = state.messages[ui.activeConvId] || [];
    const target = msgs.find((m) => m.id === replyBtn.dataset.replyMsg);
    if (target) {
      ui.replyTo = { id: target.id, senderId: target.senderId, text: target.text };
      renderReplyPreview();
      messageInputEl.focus();
    }
    return;
  }
  const delBtn = e.target.closest('[data-delete-msg]');
  if (delBtn) {
    openConfirmModal(
      'Delete Message',
      'Remove this message from the conversation?',
      'Delete',
      true,
      () => deleteMessage(delBtn.dataset.deleteMsg)
    );
  }
});

// Reaction picker click
reactionPickerEl.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-quick-react]');
  if (btn && ui.reactionTargetMsgId) {
    toggleReaction(ui.reactionTargetMsgId, btn.dataset.quickReact);
    closeReactionPicker();
  }
});

// Cancel reply
document.getElementById('btn-cancel-reply').addEventListener('click', () => {
  ui.replyTo = null;
  renderReplyPreview();
});

// Composer submit & keyboard
composerFormEl.addEventListener('submit', (e) => {
  e.preventDefault();
  sendMessage(messageInputEl.value);
  messageInputEl.value = '';
  autoResizeComposer();
});

messageInputEl.addEventListener('input', () => {
  autoResizeComposer();
  if (ui.activeConvId) emitTyping(ui.activeConvId);
});

messageInputEl.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' && !e.shiftKey) {
    e.preventDefault();
    if (messageInputEl.value.trim()) {
      sendMessage(messageInputEl.value);
      messageInputEl.value = '';
      autoResizeComposer();
    }
  }
});

// Emoji picker toggle & events
btnEmojiToggleEl.addEventListener('click', (e) => {
  e.stopPropagation();
  ui.emojiOpen = !ui.emojiOpen;
  emojiPopoverEl.hidden = !ui.emojiOpen;
  btnEmojiToggleEl.setAttribute('aria-expanded', String(ui.emojiOpen));
  if (ui.emojiOpen) {
    renderEmojiPicker();
  }
});

emojiCategoriesEl.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-emoji-cat]');
  if (!btn) return;
  ui.emojiCategory = btn.dataset.emojiCat;
  ui.emojiSearch = '';
  emojiSearchEl.value = '';
  renderEmojiPicker();
});

emojiSearchEl.addEventListener('input', (e) => {
  ui.emojiSearch = e.target.value;
  renderEmojiPicker();
});

emojiGridEl.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-insert-emoji]');
  if (btn) {
    insertEmojiAtCursor(btn.dataset.insertEmoji);
  }
});

// Close popovers & modals cleanly
document.addEventListener('click', (e) => {
  if (ui.emojiOpen && !emojiPopoverEl.contains(e.target) && !btnEmojiToggleEl.contains(e.target)) {
    ui.emojiOpen = false;
    emojiPopoverEl.hidden = true;
    btnEmojiToggleEl.setAttribute('aria-expanded', 'false');
  }
  if (!reactionPickerEl.hidden && !reactionPickerEl.contains(e.target)) {
    closeReactionPicker();
  }
});

document.getElementById('btn-close-modal').addEventListener('click', closeModal);
modalBackdropEl.addEventListener('click', (e) => {
  if (e.target === modalBackdropEl) closeModal();
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    if (!modalBackdropEl.hidden) closeModal();
    else if (ui.emojiOpen) {
      ui.emojiOpen = false;
      emojiPopoverEl.hidden = true;
      btnEmojiToggleEl.setAttribute('aria-expanded', 'false');
    } else if (!reactionPickerEl.hidden) closeReactionPicker();
    else if (ui.drawerOpen) closeDrawer();
  }
});

// Initial paint
renderAll();
