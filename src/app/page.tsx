'use client';

import { useState } from 'react';
import FileUpload from './components/FileUpload';
import { api } from './services/api';

export default function Home() {
  const [text, setText] = useState('');
  const [instructions, setInstructions] = useState('');
  const [summary, setSummary] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editedSummary, setEditedSummary] = useState('');
  const [showShareForm, setShowShareForm] = useState(false);
  const [recipients, setRecipients] = useState('');
  const [subject, setSubject] = useState('Meeting Summary');
  const [message, setMessage] = useState('');

  // Function to clean up markdown formatting from AI responses
  const cleanSummaryText = (text: string) => {
    return text
      .replace(/\*\*/g, '') // Remove bold markers
      .replace(/\*/g, '')   // Remove italic markers
      .replace(/^[-*]\s*/gm, '• ') // Convert markdown bullets to clean bullets
      .replace(/^\d+\.\s*/gm, (match) => match) // Keep numbered lists
      .replace(/\n{3,}/g, '\n\n') // Remove excessive line breaks
      .trim();
  };

  const generateSummary = async () => {
    if (!text.trim() || !instructions.trim()) {
      setMessage('Please enter both text and instructions');
      return;
    }

    setIsLoading(true);
    setMessage('');

    try {
      const data = await api.generateSummary({
        text: text.trim(),
        instructions: instructions.trim(),
      });

      if (data.success) {
        const cleanedSummary = cleanSummaryText(data.summary);
        setSummary(cleanedSummary);
        setEditedSummary(cleanedSummary);
        setMessage('Summary generated successfully!');
      } else {
        setMessage(`Error: ${data.message}`);
      }
    } catch (error) {
      setMessage('Error connecting to the server. Please check if the backend is running.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleEdit = () => {
    setIsEditing(true);
    setEditedSummary(summary);
  };

  const handleSave = () => {
    setSummary(editedSummary);
    setIsEditing(false);
    setMessage('Summary updated successfully!');
  };

  const handleCancel = () => {
    setEditedSummary(summary);
    setIsEditing(false);
  };

  const handleShare = async () => {
    if (!recipients.trim()) {
      setMessage('Please enter recipient email addresses');
      return;
    }

    const emailList = recipients.split(',').map(email => email.trim());

    try {
      const data = await api.shareSummary({
        summary: summary,
        recipients: emailList,
        subject: subject,
      });

      if (data.success) {
        setMessage('Summary shared successfully!');
        setShowShareForm(false);
        setRecipients('');
      } else {
        setMessage(`Error sharing: ${data.message}`);
      }
    } catch (error) {
      setMessage('Error sharing summary. Please check if the backend is running.');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-center text-gray-800 mb-8">
          AI Meeting Notes Summarizer
        </h1>

        {/* Input Section */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h2 className="text-xl font-semibold mb-4 text-gray-800">Input Meeting Content</h2>
          
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Meeting Transcript / Notes
            </label>
            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Paste your meeting transcript, notes, or any text content here..."
              className="w-full h-32 p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none text-gray-800 placeholder-gray-500 bg-white"
              style={{ color: '#1f2937' }}
            />
          </div>

          <FileUpload 
            onFileContent={setText}
            onInstructions={setInstructions}
          />

          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Custom Instructions
            </label>
            <input
              type="text"
              value={instructions}
              onChange={(e) => setInstructions(e.target.value)}
              placeholder="e.g., 'Summarize in bullet points for executives' or 'Highlight only action items'"
              className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-800 placeholder-gray-500 bg-white"
              style={{ color: '#1f2937' }}
            />
          </div>

          <button
            onClick={generateSummary}
            disabled={isLoading}
            className="w-full bg-blue-600 text-white py-3 px-6 rounded-md hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed font-medium"
          >
            {isLoading ? 'Generating Summary...' : 'Generate Summary'}
          </button>
        </div>

        {/* Message Display */}
        {message && (
          <div className={`p-4 rounded-md mb-6 ${
            message.includes('Error') ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'
          }`}>
            {message}
          </div>
        )}

        {/* Summary Display */}
        {summary && (
          <div className="bg-white rounded-lg shadow-md p-6 mb-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-semibold text-gray-800">Generated Summary</h2>
              <div className="space-x-2">
                <button
                  onClick={handleEdit}
                  className="bg-gray-600 text-white px-4 py-2 rounded-md hover:bg-gray-700 text-sm"
                >
                  Edit
                </button>
                <button
                  onClick={() => setShowShareForm(true)}
                  className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 text-sm"
                >
                  Share
                </button>
              </div>
            </div>

            {isEditing ? (
              <div>
                <textarea
                  value={editedSummary}
                  onChange={(e) => setEditedSummary(e.target.value)}
                  className="w-full h-64 p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none mb-3 text-gray-800 bg-white"
                  style={{ color: '#1f2937' }}
                />
                <div className="flex space-x-2">
                  <button
                    onClick={handleSave}
                    className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 text-sm"
                  >
                    Save
                  </button>
                  <button
                    onClick={handleCancel}
                    className="bg-gray-500 text-white px-4 py-2 rounded-md hover:bg-gray-600 text-sm"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              <div className="max-w-none">
                <div 
                  className="bg-white border border-gray-300 rounded-md p-4 shadow-sm"
                  style={{ 
                    backgroundColor: 'white',
                    border: '1px solid #d1d5db',
                    borderRadius: '6px',
                    padding: '16px'
                  }}
                >
                  <div 
                    className="text-gray-800 text-sm leading-relaxed whitespace-pre-wrap summary-content"
                    style={{ 
                      color: '#1f2937',
                      fontFamily: 'var(--font-inter), Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
                      fontSize: '15px',
                      lineHeight: '1.8',
                      whiteSpace: 'pre-wrap',
                      wordWrap: 'break-word',
                      fontWeight: '400',
                      letterSpacing: '0.01em'
                    }}
                  >
                    {summary}
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Share Form */}
        {showShareForm && (
          <div className="bg-white rounded-lg shadow-md p-6 mb-6">
            <h2 className="text-xl font-semibold mb-4 text-gray-800">Share Summary</h2>
            
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Recipient Email Addresses
              </label>
              <input
                type="text"
                value={recipients}
                onChange={(e) => setRecipients(e.target.value)}
                placeholder="Enter email addresses separated by commas"
                className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-800 placeholder-gray-500 bg-white"
                style={{ color: '#1f2937' }}
              />
            </div>

            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Subject
              </label>
              <input
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-800 bg-white"
                style={{ color: '#1f2937' }}
              />
            </div>

            <div className="flex space-x-2">
              <button
                onClick={handleShare}
                className="bg-green-600 text-white px-6 py-2 rounded-md hover:bg-green-700 font-medium"
              >
                Send Email
              </button>
              <button
                onClick={() => setShowShareForm(false)}
                className="bg-gray-500 text-white px-6 py-2 rounded-md hover:bg-gray-600 font-medium"
              >
                Cancel
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
