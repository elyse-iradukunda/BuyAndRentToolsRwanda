import { create } from 'zustand'

const MOCK_MESSAGES = {
  'u1': [
    { id: 'm1', from: 'u1', text: 'Hello! Is the camera still available for this weekend?', at: '2026-03-24T10:23:00Z' },
    { id: 'm2', from: 'me', text: 'Yes it is! When exactly do you need it?', at: '2026-03-24T10:30:00Z' },
    { id: 'm3', from: 'u1', text: 'Saturday morning till Sunday evening. Can we negotiate the price?', at: '2026-03-24T10:35:00Z' },
  ],
  'u3': [
    { id: 'm4', from: 'u3', text: 'The sound system is available. Would you need delivery?', at: '2026-03-23T14:00:00Z' },
    { id: 'm5', from: 'me', text: 'Yes please, I am in Kicukiro.', at: '2026-03-23T14:15:00Z' },
  ],
}

const MOCK_CONVERSATIONS = [
  { id: 'u1', name: 'Jean Baptiste', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=jean', lastMessage: 'Can we negotiate the price?', unread: 1, online: true },
  { id: 'u3', name: 'Patrick Nzeyimana', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=patrick', lastMessage: 'Yes please, I am in Kicukiro.', unread: 0, online: false },
]

export const useChatStore = create((set, get) => ({
  conversations: MOCK_CONVERSATIONS,
  messages: MOCK_MESSAGES,
  activeConversation: null,

  setActiveConversation: (id) => {
    set(state => ({
      activeConversation: id,
      conversations: state.conversations.map(c => c.id === id ? { ...c, unread: 0 } : c)
    }))
  },

  sendMessage: (toId, text) => {
    const msg = { id: `m${Date.now()}`, from: 'me', text, at: new Date().toISOString() }
    set(state => ({
      messages: {
        ...state.messages,
        [toId]: [...(state.messages[toId] || []), msg]
      },
      conversations: state.conversations.map(c =>
        c.id === toId ? { ...c, lastMessage: text } : c
      )
    }))
  },

  getMessages: (id) => get().messages[id] || [],
  getTotalUnread: () => get().conversations.reduce((acc, c) => acc + c.unread, 0),
}))
