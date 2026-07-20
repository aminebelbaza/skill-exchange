import { useState, useEffect, useRef } from 'react';
import { API_BASE_URL, WS_URL } from '../config';

export default function Matches() {
  const [matches, setMatches] = useState([]);
  const [selectedMatch, setSelectedMatch] = useState(null);
  const [chatHistory, setChatHistory] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [loading, setLoading] = useState(true);
  const [myId, setMyId] = useState(null);

  const token = localStorage.getItem('token');
  
  const selectedMatchRef = useRef(null);
  useEffect(() => {
    selectedMatchRef.current = selectedMatch;
  }, [selectedMatch]);

  // 1. Fetch my own user ID and my matches on load
  useEffect(() => {
    fetch(`${API_BASE_URL}/users/me`, {
      headers: { 'Authorization': `Bearer ${token}` }
    })
      .then(res => res.json())
      .then(data => setMyId(data.id))
      .catch(err => console.error(err));

    fetch(`${API_BASE_URL}/matches`, {
      headers: { 'Authorization': `Bearer ${token}` }
    })
      .then(res => {
        if (!res.ok) throw new Error("Failed to fetch matches");
        return res.json();
      })
      .then(data => {
        setMatches(data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, [token]);

  // 2. The Live WebSocket Connection
  useEffect(() => {
    if (!myId) return;

    const ws = new WebSocket(`${WS_URL}/ws/${myId}`);

    ws.onmessage = (event) => {
      const incomingMessage = JSON.parse(event.data);
      if (selectedMatchRef.current && selectedMatchRef.current.user_id === incomingMessage.sender_id) {
        setChatHistory(prev => [...prev, incomingMessage]);
      }
    };

    return () => ws.close();
  }, [myId]);

  // 3. Fetch chat history when a match is clicked
  useEffect(() => {
    if (!selectedMatch) return;

    fetch(`${API_BASE_URL}/messages/${selectedMatch.user_id}`, {
      headers: { 'Authorization': `Bearer ${token}` }
    })
      .then(res => res.json())
      .then(data => setChatHistory(data))
      .catch(err => console.error("Error fetching chat history", err));
  }, [selectedMatch, token]);

  // 4. Send a message
  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!newMessage.trim() || !selectedMatch) return;

    try {
      const response = await fetch(`${API_BASE_URL}/messages`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          receiver_id: selectedMatch.user_id,
          content: newMessage
        })
      });

      if (response.ok) {
        const sentMsg = await response.json();
        setChatHistory(prev => [...prev, sentMsg]);
        setNewMessage('');
      }
    } catch (error) {
      console.error("Failed to send message", error);
    }
  };

  return (
    <div className="glass-card animate-in delay-1" style={{ 
      display: 'flex', 
      height: '75vh', 
      margin: '0 auto', 
      overflow: 'hidden',
    }}>
      
      {/* LEFT SIDE: MATCHES SIDEBAR */}
      <div style={{ 
        flex: '0 0 320px', 
        borderRight: 'var(--border-glass)', 
        display: 'flex', 
        flexDirection: 'column',
        background: 'rgba(0,0,0,0.2)'
      }}>
        <div style={{ padding: '30px 25px', borderBottom: 'var(--border-glass)' }}>
          <h2 style={{ margin: 0, fontSize: '24px', fontWeight: '800' }}>
            Connections
          </h2>
          <p className="subtitle" style={{ margin: '5px 0 0 0' }}>Find your skill partners</p>
        </div>

        <div style={{ flex: 1, overflowY: 'auto', padding: '20px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {loading ? (
            <p style={{ color: 'var(--text-secondary)', textAlign: 'center', marginTop: '20px' }}>Loading matches...</p>
          ) : matches.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '20px', background: 'rgba(0,0,0,0.2)', borderRadius: 'var(--radius-md)' }}>
              <p style={{ color: 'var(--text-secondary)', fontSize: '14px', margin: 0 }}>No matches yet.</p>
              <p style={{ color: 'var(--text-tertiary)', fontSize: '12px', marginTop: '5px' }}>Add more skills!</p>
            </div>
          ) : (
            matches.map(match => {
              const isSelected = selectedMatch?.user_id === match.user_id;
              return (
                <div 
                  key={match.user_id}
                  onClick={() => setSelectedMatch(match)}
                  style={{
                    padding: '15px',
                    borderRadius: 'var(--radius-md)',
                    background: isSelected ? 'var(--gradient-main)' : 'rgba(255,255,255,0.03)',
                    color: isSelected ? 'white' : 'var(--text-primary)',
                    cursor: 'pointer',
                    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                    boxShadow: isSelected ? '0 10px 20px rgba(139, 92, 246, 0.3)' : 'none',
                    border: isSelected ? 'none' : 'var(--border-glass)',
                    transform: isSelected ? 'scale(1.02)' : 'scale(1)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px'
                  }}
                  onMouseOver={(e) => { if(!isSelected) e.currentTarget.style.background = 'rgba(255,255,255,0.08)' }}
                  onMouseOut={(e) => { if(!isSelected) e.currentTarget.style.background = 'rgba(255,255,255,0.03)' }}
                >
                  <div style={{ 
                    width: '40px', height: '40px', borderRadius: '50%', 
                    background: 'var(--item-bg)', border: '1px solid rgba(255,255,255,0.2)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden', flexShrink: 0
                  }}>
                    {match.profile_picture_url ? (
                      <img src={match.profile_picture_url} alt="Profile" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    ) : (
                      <span style={{ fontWeight: 'bold' }}>{match.username.charAt(0).toUpperCase()}</span>
                    )}
                  </div>
                  <div>
                    <h4 style={{ margin: 0, fontSize: '16px', fontWeight: '700' }}>{match.username}</h4>
                    <div style={{ 
                      display: 'inline-block', 
                      marginTop: '4px', 
                      padding: '2px 8px', 
                      backgroundColor: isSelected ? 'rgba(255,255,255,0.2)' : 'rgba(139, 92, 246, 0.15)', 
                      color: isSelected ? 'white' : 'var(--accent-primary)', 
                      borderRadius: '20px', 
                      fontSize: '10px', 
                      fontWeight: '600' 
                    }}>
                      ✨ 100% Match
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* RIGHT SIDE: CHAT PANE */}
      <div style={{ 
        flex: 1, 
        display: 'flex', 
        flexDirection: 'column',
        position: 'relative'
      }}>
        {selectedMatch ? (
          <>
            {/* Chat Header */}
            <div style={{ 
              padding: '25px 30px', 
              background: 'rgba(0,0,0,0.3)', 
              borderBottom: 'var(--border-glass)',
              display: 'flex',
              alignItems: 'center',
              gap: '15px'
            }}>
              <div style={{ width: '45px', height: '45px', borderRadius: '50%', background: 'var(--gradient-main)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontSize: '20px', fontWeight: 'bold', overflow: 'hidden' }}>
                {selectedMatch.profile_picture_url ? (
                  <img src={selectedMatch.profile_picture_url} alt="Profile" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                ) : (
                  selectedMatch.username.charAt(0).toUpperCase()
                )}
              </div>
              <div>
                <h3 style={{ margin: 0, fontSize: '18px', fontWeight: '700' }}>{selectedMatch.username}</h3>
                <span style={{ color: 'var(--success)', fontSize: '13px', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '5px' }}>
                  <span style={{ display: 'inline-block', width: '8px', height: '8px', backgroundColor: 'var(--success)', borderRadius: '50%', boxShadow: '0 0 10px var(--success)' }}></span> Online
                </span>
              </div>
            </div>

            {/* Message History */}
            <div style={{ 
              flex: 1, 
              overflowY: 'auto', 
              padding: '30px', 
              display: 'flex', 
              flexDirection: 'column', 
              gap: '15px' 
            }}>
              {chatHistory.length === 0 ? (
                <div style={{ margin: 'auto', textAlign: 'center', color: 'var(--text-secondary)' }}>
                  <div style={{ fontSize: '40px', marginBottom: '10px' }}>👋</div>
                  <p style={{ margin: 0, fontWeight: '500' }}>Say hello to {selectedMatch.username}!</p>
                </div>
              ) : (
                chatHistory.map(msg => {
                  const isMe = msg.receiver_id === selectedMatch.user_id;
                  return (
                    <div 
                      key={msg.id} 
                      className="animate-in"
                      style={{
                        alignSelf: isMe ? 'flex-end' : 'flex-start',
                        background: isMe ? 'var(--gradient-main)' : 'rgba(255,255,255,0.05)',
                        color: 'white',
                        padding: '14px 20px',
                        borderRadius: isMe ? '20px 20px 4px 20px' : '20px 20px 20px 4px',
                        border: isMe ? 'none' : 'var(--border-glass)',
                        maxWidth: '65%',
                        wordBreak: 'break-word',
                        boxShadow: isMe ? '0 4px 15px rgba(139, 92, 246, 0.3)' : 'none',
                        fontSize: '15px',
                        lineHeight: '1.5'
                      }}
                    >
                      {msg.content}
                    </div>
                  );
                })
              )}
            </div>

            {/* Input Form */}
            <div style={{ padding: '20px 30px', background: 'rgba(0,0,0,0.3)', borderTop: 'var(--border-glass)' }}>
              <form onSubmit={handleSendMessage} style={{ display: 'flex', gap: '15px', position: 'relative' }}>
                <input 
                  type="text"
                  placeholder="Type a message..."
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  style={{
                    flex: 1,
                    padding: '16px 25px',
                    borderRadius: '30px',
                    border: 'var(--border-glass)',
                    background: 'rgba(0,0,0,0.4)',
                    color: 'white',
                    fontSize: '15px',
                    outline: 'none',
                    transition: 'all 0.2s',
                  }}
                  onFocus={(e) => {
                    e.target.style.borderColor = 'var(--accent-primary)';
                    e.target.style.boxShadow = 'var(--shadow-glow)';
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = 'rgba(255, 255, 255, 0.08)';
                    e.target.style.boxShadow = 'none';
                  }}
                />
                <button 
                  type="submit" 
                  style={{
                    width: '52px',
                    height: '52px',
                    borderRadius: '50%',
                    background: 'var(--gradient-main)',
                    color: 'white',
                    border: 'none',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: '0 4px 15px rgba(139, 92, 246, 0.4)',
                    transition: 'transform 0.2s'
                  }}
                  onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
                  onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="22" y1="2" x2="11" y2="13"></line>
                    <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
                  </svg>
                </button>
              </form>
            </div>
          </>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', height: '100%' }}>
            <div style={{ fontSize: '60px', marginBottom: '20px', opacity: '0.8', animation: 'slideInUp 0.5s ease-out' }}>🎯</div>
            <h3 style={{ margin: '0 0 10px 0', fontSize: '24px' }}>Your Matches Await</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '15px', maxWidth: '300px', textAlign: 'center' }}>
              Select a skill partner from the menu on the left to start collaborating.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}