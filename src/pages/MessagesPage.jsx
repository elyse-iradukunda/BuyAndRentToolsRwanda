import { useState, useEffect, useRef } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useChatStore } from '../stores/useChatStore'
import { Send, Search } from 'lucide-react'

export default function MessagesPage() {
  const { conversationId } = useParams()
  const navigate = useNavigate()
  const { conversations, getMessages, sendMessage, setActiveConversation, activeConversation } = useChatStore()
  const [text, setText] = useState('')
  const messagesEndRef = useRef(null)

  const activeId = conversationId || activeConversation || conversations[0]?.id
  const messages = getMessages(activeId)
  const activePerson = conversations.find(c => c.id === activeId)

  useEffect(() => {
    if (activeId) setActiveConversation(activeId)
  }, [activeId])

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const handleSend = (e) => {
    e.preventDefault()
    if (!text.trim() || !activeId) return
    sendMessage(activeId, text.trim())
    setText('')
  }

  const formatTime = (iso) => {
    const d = new Date(iso)
    return d.toLocaleTimeString('en-RW', { hour: '2-digit', minute: '2-digit' })
  }

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '300px 1fr', height: 'calc(100vh - 72px)', background: 'var(--bg-base)' }}>
      {/* Conversation List */}
      <div style={{ background: 'var(--bg-surface)', borderRight: '1px solid var(--border)', display: 'flex', flexDirection: 'column' }}>
        <div style={{ padding: '1.25rem', borderBottom: '1px solid var(--border)' }}>
          <h2 style={{ fontSize: '1rem', marginBottom: '0.75rem' }}>Messages</h2>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'var(--bg-raised)', borderRadius: 'var(--radius-full)', padding: '0.5rem 0.9rem', border: '1px solid var(--border)' }}>
            <Search size={14} color="var(--text-muted)" />
            <input style={{ background: 'transparent', border: 'none', outline: 'none', fontSize: '0.85rem', color: 'var(--text-primary)', width: '100%' }} placeholder="Search messages..." />
          </div>
        </div>
        <div style={{ flex: 1, overflowY: 'auto' }}>
          {conversations.map(conv => (
            <button key={conv.id} onClick={() => navigate(`/messages/${conv.id}`)}
              style={{ width: '100%', display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '1rem 1.25rem', background: activeId === conv.id ? 'rgba(14,165,233,0.08)' : 'transparent', borderLeft: activeId === conv.id ? '3px solid var(--primary)' : '3px solid transparent', border: 'none', cursor: 'pointer', textAlign: 'left', transition: 'var(--transition)' }}>
              <div style={{ position: 'relative', flexShrink: 0 }}>
                <img src={conv.avatar} alt={conv.name} style={{ width: 44, height: 44, borderRadius: '50%', background: 'var(--bg-raised)' }} />
                <span className={`status-dot ${conv.online ? 'online' : 'offline'}`} style={{ position: 'absolute', bottom: 1, right: 1, border: '2px solid var(--bg-surface)' }} />
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.2rem' }}>
                  <span style={{ fontWeight: conv.unread > 0 ? 700 : 500, fontSize: '0.9rem' }}>{conv.name}</span>
                  {conv.unread > 0 && (
                    <span style={{ background: 'var(--primary)', color: '#fff', fontSize: '0.65rem', fontWeight: 700, borderRadius: '50%', width: 18, height: 18, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{conv.unread}</span>
                  )}
                </div>
                <div style={{ color: 'var(--text-muted)', fontSize: '0.78rem', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{conv.lastMessage}</div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Chat Area */}
      {activePerson ? (
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          {/* Chat Header */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '1rem 1.5rem', borderBottom: '1px solid var(--border)', background: 'var(--bg-surface)' }}>
            <div style={{ position: 'relative' }}>
              <img src={activePerson.avatar} alt={activePerson.name} style={{ width: 40, height: 40, borderRadius: '50%' }} />
              <span className={`status-dot ${activePerson.online ? 'online' : 'offline'}`} style={{ position: 'absolute', bottom: 1, right: 1, border: '2px solid var(--bg-surface)' }} />
            </div>
            <div>
              <div style={{ fontWeight: 600, fontSize: '0.95rem' }}>{activePerson.name}</div>
              <div style={{ fontSize: '0.75rem', color: activePerson.online ? 'var(--success)' : 'var(--text-muted)' }}>
                {activePerson.online ? 'Online' : 'Offline'}
              </div>
            </div>
          </div>

          {/* Messages */}
          <div style={{ flex: 1, overflowY: 'auto', padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {messages.map(msg => {
              const isMe = msg.from === 'me'
              return (
                <div key={msg.id} style={{ display: 'flex', justifyContent: isMe ? 'flex-end' : 'flex-start' }}>
                  {!isMe && <img src={activePerson.avatar} alt={activePerson.name} style={{ width: 32, height: 32, borderRadius: '50%', marginRight: '0.5rem', alignSelf: 'flex-end', flexShrink: 0 }} />}
                  <div style={{ maxWidth: '65%' }}>
                    <div style={{ background: isMe ? 'var(--primary)' : 'var(--bg-card)', color: isMe ? '#fff' : 'var(--text-primary)', padding: '0.65rem 1rem', borderRadius: isMe ? '18px 18px 4px 18px' : '18px 18px 18px 4px', fontSize: '0.88rem', lineHeight: 1.5, border: isMe ? 'none' : '1px solid var(--border)' }}>
                      {msg.text}
                    </div>
                    <div style={{ fontSize: '0.68rem', color: 'var(--text-muted)', marginTop: '0.25rem', textAlign: isMe ? 'right' : 'left' }}>{formatTime(msg.at)}</div>
                  </div>
                </div>
              )
            })}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <form onSubmit={handleSend} style={{ padding: '1rem 1.5rem', borderTop: '1px solid var(--border)', background: 'var(--bg-surface)', display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
            <input
              className="input"
              style={{ flex: 1, borderRadius: 'var(--radius-full)', background: 'var(--bg-raised)' }}
              placeholder="Type a message..."
              value={text}
              onChange={e => setText(e.target.value)}
            />
            <button type="submit" className="btn btn-primary" style={{ borderRadius: '50%', width: 42, height: 42, padding: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <Send size={16} />
            </button>
          </form>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: 'var(--text-muted)' }}>
          <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>💬</div>
          <p>Select a conversation to start chatting</p>
        </div>
      )}
    </div>
  )
}
