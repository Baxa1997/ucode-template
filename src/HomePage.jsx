import React, { useState, useRef, useEffect } from 'react';
import { LayoutTemplate, Paperclip, ArrowUp, Plus, Mic, Sparkles, X, MessageSquare, Terminal, PenTool, Database, BarChart3, Globe } from 'lucide-react';
import TemplateModal from './TemplateModal';
import { samplePrompts } from './mockData';
import './styles.css';

// Prompt Modal Component
const PromptLibraryModal = ({ isOpen, onClose, onSelect }) => {
  if (!isOpen) return null;

  const promptCategories = [
    { icon: MessageSquare, label: "All Prompts" },
    { icon: Terminal, label: "Development" },
    { icon: PenTool, label: "Design" },
    { icon: Database, label: "Data" },
    { icon: BarChart3, label: "Analytics" },
  ];

  return (
    <div className="prompt-modal-overlay" onClick={onClose}>
      <div className="prompt-modal-content" onClick={e => e.stopPropagation()}>
        <div className="prompt-modal-header">
           <div className="prompt-modal-title">
              <Sparkles size={20} color="#4299E1" />
              <span>Prompt Library</span>
           </div>
           <button className="modal-close" onClick={onClose}>
              <X size={20} />
           </button>
        </div>
        
        <div className="prompt-grid">
           {samplePrompts.map((p, index) => (
             <div key={index} className="prompt-card" onClick={() => onSelect(p)}>
                <div className="prompt-card-icon">
                    <Terminal size={18} />
                </div>
                <div className="prompt-card-text">{p}</div>
                <div className="prompt-card-category">Development</div>
             </div>
           ))}
           {/* Adding more dummy prompts to show scalar */}
           <div className="prompt-card" onClick={() => onSelect("Generate a dark mode color palette for a fintech app.")}>
                <div className="prompt-card-icon">
                    <PenTool size={18} />
                </div>
                <div className="prompt-card-text">Generate a dark mode color palette for a fintech app.</div>
                <div className="prompt-card-category">Design</div>
           </div>
           <div className="prompt-card" onClick={() => onSelect("Write a SQL schema for a multi-tenant SaaS application.")}>
                <div className="prompt-card-icon">
                    <Database size={18} />
                </div>
                <div className="prompt-card-text">Write a SQL schema for a multi-tenant SaaS application.</div>
                <div className="prompt-card-category">Data</div>
           </div>
        </div>
      </div>
    </div>
  );
};

const HomePage = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isPromptLibraryOpen, setIsPromptLibraryOpen] = useState(false);
  const [prompt, setPrompt] = useState('');
  const textareaRef = useRef(null);

  // Auto-resize textarea
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = textareaRef.current.scrollHeight + 'px';
    }
  }, [prompt]);

  const handleSend = () => {
    if (!prompt.trim()) return;
    console.log('User Prompt:', prompt);
    // Logic for AI generation
    setPrompt('');
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handlePromptSelect = (selectedPrompt) => {
    setPrompt(selectedPrompt);
    setIsPromptLibraryOpen(false);
    if (textareaRef.current) {
        textareaRef.current.focus();
    }
  };

  return (
    <>
      <div className="background-glow"></div>
      
      <div className="home-container">
        
        <div className="home-content-wrapper">
          
          {/* Badge / Pill */}
          <div className="blue-pill">
            <span style={{ background: 'rgba(255,255,255,0.2)', borderRadius: '50%', width: '6px', height: '6px' }}></span>
            New: Introducing Smart Templates
          </div>

          {/* Hero Text */}
          <h1 className="home-title">
            Build something <span className="text-gradient">Lovable</span>
          </h1>
          <p className="home-subtitle">
            Create appropriate Admin Panel for your business with Ucode AI
          </p>

          {/* Centered Input "Island" */}
          <div className="prompt-container">
            <textarea
              ref={textareaRef}
              className="prompt-textarea"
              placeholder="Ask u-code to create an internal tool..."
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              onKeyDown={handleKeyDown}
              rows={1}
            />
            
            <div className="prompt-footer">
              <div className="prompt-actions-left">
                
                {/* Add Button */}
                <button className="action-btn" title="Add File">
                  <Plus size={18} />
                </button>

                {/* Templates Button */}
                <button 
                  className="action-btn templates-btn-inline" 
                  onClick={() => setIsModalOpen(true)}
                  title="Browse Templates"
                >
                  <LayoutTemplate size={16} />
                  <span>Templates</span>
                </button>

                {/* Attach Button */}
                <button className="action-btn" title="Attach">
                  <Paperclip size={16} />
                  <span>Attach</span>
                </button>

                 {/* Prompts Button (Triggers Modal) */}
                <button 
                    className={`action-btn ${isPromptLibraryOpen ? 'active' : ''}`}
                    onClick={() => setIsPromptLibraryOpen(true)}
                    title="Open Prompt Library"
                >
                    <Sparkles size={16} />
                    <span>Prompts</span>
                </button>

              </div>
              
              <div className="prompt-actions-right">
                 {/* Voice Input (Visual only) */}
                <button className="action-btn" title="Voice Input">
                    <Mic size={18} />
                </button>

                {/* Send Button */}
                <button 
                  className="send-btn-circle" 
                  onClick={handleSend}
                  disabled={!prompt.trim()}
                >
                  <ArrowUp size={20} strokeWidth={2.5} />
                </button>
              </div>
            </div>
          </div>
          
        </div>

      </div>

      {/* Templates Modal */}
      <TemplateModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
      />

      {/* Prompts Library Modal */}
      <PromptLibraryModal
        isOpen={isPromptLibraryOpen}
        onClose={() => setIsPromptLibraryOpen(false)}
        onSelect={handlePromptSelect}
      />
    </>
  );
};

export default HomePage;
