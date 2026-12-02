'use client';

import React, { useEffect, useRef, useState } from 'react';
import {
  RiArrowUpLine,
  RiDeleteBin6Line,
  RiEditBoxLine,
  RiSidebarFoldLine,
  RiSidebarUnfoldLine,
  RiSparkling2Line,
  RiStopFill,
} from 'react-icons/ri';
import styles from './NegotiateWithAi.module.scss';
import { INITIAL_RECENT_CHATS, generateAiResponse } from './mockNegotiationData';

const STORAGE_KEY = 'accordo_negotiate_ai_chats_v1';

/**
 * Renders plain text with lightweight **bold** and line-break support.
 */
function FormattedMessage({ content, showCursor = false }) {
  const paragraphs = content.split('\n\n');

  return (
    <>
      {paragraphs.map((para, pIdx) => {
        const lines = para.split('\n');
        const isLastPara = pIdx === paragraphs.length - 1;
        return (
          <p key={pIdx}>
            {lines.map((line, lIdx) => {
              const parts = line.split(/(\*\*.*?\*\*)/g);
              const isLastLine = lIdx === lines.length - 1;
              return (
                <React.Fragment key={lIdx}>
                  {parts.map((part, idx) =>
                    part.startsWith('**') && part.endsWith('**') ? (
                      <strong key={idx}>{part.slice(2, -2)}</strong>
                    ) : (
                      <React.Fragment key={idx}>{part}</React.Fragment>
                    )
                  )}
                  {showCursor && isLastPara && isLastLine && (
                    <span className={styles.streamingCursor} aria-hidden="true" />
                  )}
                  {lIdx < lines.length - 1 && <br />}
                </React.Fragment>
              );
            })}
          </p>
        );
      })}
    </>
  );
}

const NegotiateWithAi = () => {
  const [chats, setChats] = useState(INITIAL_RECENT_CHATS);
  const [activeChatId, setActiveChatId] = useState(null);
  const [inputValue, setInputValue] = useState('');
  const [generationPhase, setGenerationPhase] = useState('idle'); // 'idle' | 'thinking' | 'streaming'
  const [streamingState, setStreamingState] = useState(null); // { chatId, content }
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [headerHeight, setHeaderHeight] = useState(105);

  const textareaRef = useRef(null);
  const messagesScrollRef = useRef(null);
  const thinkingTimerRef = useRef(null);
  const streamIntervalRef = useRef(null);
  const streamingRef = useRef(null);
  const shouldAutoScrollRef = useRef(true);

  const isGenerating = generationPhase !== 'idle';

  const clearGenerationTimers = () => {
    if (thinkingTimerRef.current) {
      clearTimeout(thinkingTimerRef.current);
      thinkingTimerRef.current = null;
    }
    if (streamIntervalRef.current) {
      clearInterval(streamIntervalRef.current);
      streamIntervalRef.current = null;
    }
  };

  // Hydrate saved chats from localStorage on mount
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          setChats(parsed);
        }
      }
    } catch {
      // Ignore storage errors
    }

    // Collapse sidebar by default on mobile screens
    if (typeof window !== 'undefined' && window.innerWidth < 768) {
      setSidebarOpen(false);
    }

    // Measure site header height so chat + sidebar stay locked below header
    const updateHeaderHeight = () => {
      const headerEl = document.querySelector('header');
      if (headerEl) {
        const rect = headerEl.getBoundingClientRect();
        if (rect.height > 0) {
          setHeaderHeight(Math.round(rect.height));
        }
      }
    };

    updateHeaderHeight();
    const headerEl = document.querySelector('header');
    let resizeObserver;
    if (headerEl && typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(updateHeaderHeight);
      resizeObserver.observe(headerEl);
    }
    window.addEventListener('resize', updateHeaderHeight);

    return () => {
      clearGenerationTimers();
      window.removeEventListener('resize', updateHeaderHeight);
      if (resizeObserver) resizeObserver.disconnect();
    };
  }, []);

  // Persist chats to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(chats));
    } catch {
      // Ignore storage errors
    }
  }, [chats]);

  const activeChat = chats.find((c) => c.id === activeChatId) || null;
  const messages = activeChat ? activeChat.messages : [];
  const activeStreaming =
    streamingState && streamingState.chatId === activeChatId ? streamingState : null;

  // Auto-scroll ONLY the messages container (never the outer page)
  useEffect(() => {
    const container = messagesScrollRef.current;
    if (!container || !shouldAutoScrollRef.current) return;

    container.scrollTo({
      top: container.scrollHeight,
      behavior: generationPhase === 'streaming' ? 'auto' : 'smooth',
    });
  }, [messages.length, generationPhase, activeStreaming?.content]);

  const handleMessagesScroll = () => {
    const container = messagesScrollRef.current;
    if (!container) return;
    const distanceFromBottom =
      container.scrollHeight - container.scrollTop - container.clientHeight;
    shouldAutoScrollRef.current = distanceFromBottom < 120;
  };

  // Auto-resize textarea
  const adjustTextareaHeight = () => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = `${Math.min(el.scrollHeight, 140)}px`;
  };

  const commitStreamingMessage = (chatId, content) => {
    if (!content) return;
    const aiMsg = {
      id: `a-${Date.now()}`,
      role: 'assistant',
      content,
    };
    setChats((prev) =>
      prev.map((chat) =>
        chat.id === chatId ? { ...chat, messages: [...chat.messages, aiMsg] } : chat
      )
    );
  };

  const handleStopGenerating = () => {
    clearGenerationTimers();
    if (streamingRef.current && streamingRef.current.content) {
      commitStreamingMessage(streamingRef.current.chatId, streamingRef.current.content);
    }
    streamingRef.current = null;
    setStreamingState(null);
    setGenerationPhase('idle');
  };

  const handleNewChat = () => {
    clearGenerationTimers();
    streamingRef.current = null;
    setStreamingState(null);
    setGenerationPhase('idle');
    setActiveChatId(null);
    setInputValue('');
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.focus();
    }
    if (typeof window !== 'undefined' && window.innerWidth < 768) {
      setSidebarOpen(false);
    }
  };

  const handleSelectChat = (chatId) => {
    clearGenerationTimers();
    streamingRef.current = null;
    setStreamingState(null);
    setGenerationPhase('idle');
    setActiveChatId(chatId);
    if (typeof window !== 'undefined' && window.innerWidth < 768) {
      setSidebarOpen(false);
    }
  };

  const handleDeleteChat = (e, chatId) => {
    e.stopPropagation();
    if (streamingRef.current?.chatId === chatId) {
      clearGenerationTimers();
      streamingRef.current = null;
      setStreamingState(null);
      setGenerationPhase('idle');
    }
    setChats((prev) => prev.filter((c) => c.id !== chatId));
    if (activeChatId === chatId) {
      setActiveChatId(null);
    }
  };

  const handleSend = (e) => {
    if (e) e.preventDefault();
    if (isGenerating) {
      handleStopGenerating();
      return;
    }

    const trimmed = inputValue.trim();
    if (!trimmed) return;

    const userMsg = {
      id: `u-${Date.now()}`,
      role: 'user',
      content: trimmed,
    };

    let targetChatId = activeChatId;
    let nextMessageCount = 1;

    if (!targetChatId) {
      const newChatId = `chat-${Date.now()}`;
      const title = trimmed.length > 38 ? `${trimmed.slice(0, 38)}...` : trimmed;
      const newChat = {
        id: newChatId,
        title,
        updatedAt: 'Just now',
        messages: [userMsg],
      };
      targetChatId = newChatId;
      setChats((prev) => [newChat, ...prev]);
      setActiveChatId(newChatId);
    } else {
      setChats((prev) =>
        prev.map((chat) => {
          if (chat.id !== targetChatId) return chat;
          nextMessageCount = chat.messages.length + 1;
          return {
            ...chat,
            updatedAt: 'Just now',
            messages: [...chat.messages, userMsg],
          };
        })
      );
    }

    setInputValue('');
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
    }
    shouldAutoScrollRef.current = true;

    const capturedChatId = targetChatId;
    const fullReply = generateAiResponse(trimmed, nextMessageCount);
    const tokens = fullReply.match(/\S+\s*/g) || [fullReply];

    // Phase 1: Smooth Thinking state
    setGenerationPhase('thinking');
    setStreamingState({ chatId: capturedChatId, content: '' });
    streamingRef.current = { chatId: capturedChatId, content: '' };

    thinkingTimerRef.current = setTimeout(() => {
      // Phase 2: Smooth word-by-word streaming
      setGenerationPhase('streaming');
      let tokenIndex = 0;

      streamIntervalRef.current = setInterval(() => {
        // Reveal 1-2 tokens per tick for a natural ChatGPT streaming cadence
        const step = tokenIndex < 6 ? 1 : 2;
        const nextIndex = Math.min(tokenIndex + step, tokens.length);
        const partial = tokens.slice(0, nextIndex).join('');
        tokenIndex = nextIndex;

        streamingRef.current = { chatId: capturedChatId, content: partial };
        setStreamingState({ chatId: capturedChatId, content: partial });

        if (tokenIndex >= tokens.length) {
          clearInterval(streamIntervalRef.current);
          streamIntervalRef.current = null;
          commitStreamingMessage(capturedChatId, fullReply);
          streamingRef.current = null;
          setStreamingState(null);
          setGenerationPhase('idle');
        }
      }, 28);
    }, 800);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      if (!isGenerating) {
        handleSend();
      }
    }
  };

  const renderInputBox = () => (
    <form className={styles.inputForm} onSubmit={handleSend}>
      <textarea
        ref={textareaRef}
        rows={1}
        className={styles.chatInput}
        placeholder="Ask anything or negotiate a price..."
        value={inputValue}
        onChange={(e) => {
          setInputValue(e.target.value);
          adjustTextareaHeight();
        }}
        onKeyDown={handleKeyDown}
        aria-label="Message Accordo AI"
      />
      <button
        type="submit"
        className={styles.sendBtn}
        disabled={!isGenerating && !inputValue.trim()}
        aria-label={isGenerating ? 'Stop generating' : 'Send message'}
        title={isGenerating ? 'Stop generating' : 'Send message'}
      >
        {isGenerating ? <RiStopFill /> : <RiArrowUpLine />}
      </button>
    </form>
  );

  return (
    <div
      className={styles.chatWrapper}
      style={{
        '--header-height': `${headerHeight}px`,
        '--chat-height': `calc(100dvh - ${headerHeight}px)`,
      }}
    >
      {sidebarOpen && (
        <div
          className={styles.mobileBackdrop}
          onClick={() => setSidebarOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Left Sidebar: New chat + Recents only */}
      <aside
        className={`${styles.sidebar} ${!sidebarOpen ? styles.sidebarCollapsed : ''}`}
        aria-label="Chat history sidebar"
      >
        <div className={styles.sidebarHeader}>
          <div className={styles.brandLabel}>
            <span className={styles.brandIcon}>
              <RiSparkling2Line />
            </span>
            <span>Accordo AI</span>
          </div>
          <button
            type="button"
            className={styles.iconBtn}
            onClick={() => setSidebarOpen(false)}
            aria-label="Close sidebar"
            title="Close sidebar"
          >
            <RiSidebarFoldLine />
          </button>
        </div>

        <div className={styles.newChatWrap}>
          <button
            type="button"
            className={`${styles.newChatBtn} ${!activeChatId ? styles.newChatActive : ''}`}
            onClick={handleNewChat}
          >
            <RiEditBoxLine />
            <span>New chat</span>
          </button>
        </div>

        <div className={styles.recentsSection} data-lenis-prevent>
          <div className={styles.recentsLabel}>Recents</div>
          {chats.length === 0 ? (
            <div className={styles.emptyRecents}>No recent negotiations yet.</div>
          ) : (
            <ul className={styles.recentsList}>
              {chats.map((chat) => {
                const isActive = chat.id === activeChatId;
                return (
                  <li
                    key={chat.id}
                    className={`${styles.recentItem} ${isActive ? styles.recentItemActive : ''}`}
                  >
                    <button
                      type="button"
                      className={styles.recentBtn}
                      onClick={() => handleSelectChat(chat.id)}
                      title={chat.title}
                    >
                      <span className={styles.recentTitle}>{chat.title}</span>
                    </button>
                    <button
                      type="button"
                      className={styles.deleteChatBtn}
                      onClick={(e) => handleDeleteChat(e, chat.id)}
                      aria-label={`Delete ${chat.title}`}
                      title="Delete chat"
                    >
                      <RiDeleteBin6Line />
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </aside>

      {/* Main Chat Area */}
      <section className={styles.mainArea}>
        <div className={styles.topBar}>
          {!sidebarOpen && (
            <button
              type="button"
              className={styles.iconBtn}
              onClick={() => setSidebarOpen(true)}
              aria-label="Open sidebar"
              title="Open sidebar"
            >
              <RiSidebarUnfoldLine />
            </button>
          )}
          <span className={styles.topBarTitle}>
            {activeChat ? activeChat.title : 'Negotiate with AI'}
          </span>
        </div>

        {messages.length === 0 ? (
          <div className={styles.emptyState}>
            <h1 className={styles.emptyHeading}>Where should we begin?</h1>
            <p className={styles.emptySubtext}>
              Negotiate product pricing, bulk order discounts, or custom deals with Accordo AI.
            </p>
            <div className={styles.centeredInputContainer}>{renderInputBox()}</div>
          </div>
        ) : (
          <>
            <div
              className={styles.messagesScroll}
              ref={messagesScrollRef}
              onScroll={handleMessagesScroll}
              data-lenis-prevent
            >
              <div className={styles.messagesList}>
                {messages.map((msg) =>
                  msg.role === 'user' ? (
                    <div key={msg.id} className={`${styles.messageRow} ${styles.userRow}`}>
                      <div className={styles.userBubble}>{msg.content}</div>
                    </div>
                  ) : (
                    <div key={msg.id} className={`${styles.messageRow} ${styles.assistantRow}`}>
                      <div className={styles.assistantAvatar} aria-hidden="true">
                        <RiSparkling2Line />
                      </div>
                      <div className={styles.assistantContent}>
                        <FormattedMessage content={msg.content} />
                      </div>
                    </div>
                  )
                )}

                {generationPhase === 'thinking' && activeStreaming && (
                  <div className={`${styles.messageRow} ${styles.assistantRow}`}>
                    <div
                      className={`${styles.assistantAvatar} ${styles.avatarThinking}`}
                      aria-hidden="true"
                    >
                      <RiSparkling2Line />
                    </div>
                    <div className={styles.assistantContent}>
                      <div className={styles.thinkingState} aria-label="AI is thinking">
                        <span className={styles.thinkingText}>Thinking...</span>
                      </div>
                    </div>
                  </div>
                )}

                {generationPhase === 'streaming' && activeStreaming && (
                  <div className={`${styles.messageRow} ${styles.assistantRow}`}>
                    <div
                      className={`${styles.assistantAvatar} ${styles.avatarThinking}`}
                      aria-hidden="true"
                    >
                      <RiSparkling2Line />
                    </div>
                    <div className={styles.assistantContent}>
                      <FormattedMessage content={activeStreaming.content} showCursor />
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className={styles.bottomInputArea}>
              <div className={styles.bottomInputInner}>
                {renderInputBox()}
                <div className={styles.disclaimer}>
                  Accordo AI can help you explore pricing and deals. Final offers are subject to store terms.
                </div>
              </div>
            </div>
          </>
        )}
      </section>
    </div>
  );
};

export default NegotiateWithAi;
