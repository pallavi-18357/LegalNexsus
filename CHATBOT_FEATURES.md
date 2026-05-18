# Chatbot Features Documentation

## 🎯 All Implemented Features

### 1. 🎤 **Dictate (Voice Input)**
- **Location**: Microphone icon in the input area
- **Functionality**: 
  - Click the microphone icon to start voice input
  - Uses Web Speech API for speech recognition
  - Automatically converts speech to text in the input field
  - Icon changes to red with slash when listening
  - Works best in Chrome/Edge browsers
- **How to use**: Click the mic icon, speak your question, and it will appear in the text box

### 2. 📋 **Copy Response**
- **Location**: Copy icon on each bot message (appears on hover)
- **Functionality**:
  - Click to copy the entire bot response to clipboard
  - Shows toast notification "Copied to clipboard!"
  - Works with all text content
- **How to use**: Hover over a bot message, click the copy icon

### 3. 👍👎 **Like/Dislike Feedback System**
- **Location**: Thumbs up/down icons on bot messages
- **Functionality**:
  - Click thumbs up to like a response (turns green)
  - Click thumbs down to dislike (turns red)
  - Only one can be active at a time
  - Shows "Thank you for your feedback!" toast
  - Feedback is stored in message data attribute
- **How to use**: Hover over bot message, click thumbs up or down

### 4. 🔗 **Share Button**
- **Location**: Share icon on bot messages
- **Functionality**:
  - Uses native Web Share API if available
  - Falls back to copying to clipboard
  - Shares message text with title and URL
  - Works on mobile and desktop
- **How to use**: Hover over bot message, click share icon

### 5. ⋮ **More Options Menu**
- **Location**: Three dots icon on bot messages
- **Functionality**:
  - Dropdown menu with additional options
  - Currently includes "Branch in New Chat"
  - Can be extended with more options
  - Closes when clicking outside
- **How to use**: Hover over bot message, click three dots, select option

### 6. 🔊 **Read Aloud (Text-to-Speech)**
- **Location**: Speaker icon on bot messages
- **Functionality**:
  - Converts bot response to speech
  - Uses browser's built-in Speech Synthesis API
  - Click again to stop reading
  - Natural voice with proper pronunciation
- **How to use**: Hover over bot message, click speaker icon

### 7. 🌿 **Branch in New Chat**
- **Location**: More Options menu → Branch in New Chat
- **Functionality**:
  - Starts a fresh conversation
  - Clears current chat history
  - Shows welcome message and suggestions again
  - Confirms before clearing (prevents accidental clicks)
- **How to use**: Click three dots → Branch in New Chat → Confirm

---

## 🎨 UI/UX Features

### **Hover Actions**
- All action buttons appear on hover over bot messages
- Smooth fade-in animation
- Clean, unobtrusive design

### **Toast Notifications**
- Appears for user feedback (copy, like, share, etc.)
- Auto-dismisses after 2 seconds
- Smooth slide-up animation
- Positioned near chatbot

### **Visual Feedback**
- Like button turns green when active
- Dislike button turns red when active
- Microphone icon pulses when listening
- All icons have hover effects

---

## 🔧 Technical Implementation

### **Technologies Used:**
1. **Web Speech API** - Voice input (Speech Recognition)
2. **Speech Synthesis API** - Text-to-speech
3. **Clipboard API** - Copy functionality
4. **Web Share API** - Native sharing
5. **Vanilla JavaScript** - No external dependencies

### **Browser Compatibility:**
- ✅ Chrome/Edge: Full support (all features)
- ✅ Firefox: Most features (voice input limited)
- ✅ Safari: Most features (voice input limited)
- ⚠️ Voice input works best in Chrome/Edge

### **Accessibility:**
- All buttons have tooltips (title attributes)
- Keyboard accessible
- Screen reader friendly
- Clear visual indicators

---

## 📝 Code Structure

### **JavaScript Functions:**
- `toggleVoiceInput()` - Handles voice input start/stop
- `readAloud(text)` - Converts text to speech
- `copyToClipboard(text)` - Copies text to clipboard
- `handleFeedback(element, type)` - Manages like/dislike
- `shareMessage(text)` - Shares message content
- `toggleMoreMenu(event)` - Shows/hides more options
- `branchNewChat()` - Starts new conversation
- `showToast(message)` - Displays notification

### **CSS Classes:**
- `.message-actions` - Container for action buttons
- `.read-aloud-btn` - Speaker icon
- `.copy-btn` - Copy icon
- `.like-btn` / `.dislike-btn` - Feedback buttons
- `.share-btn` - Share icon
- `.more-options` - More menu container
- `.toast` - Notification toast

---

## 🚀 Future Enhancements

Possible additions:
- Export chat history
- Download conversation as PDF
- Email conversation
- Print conversation
- Rate response quality (1-5 stars)
- Report inappropriate response
- Save favorite responses
- Search chat history

---

## 💡 Usage Tips

1. **Voice Input**: Speak clearly and wait for the icon to stop pulsing
2. **Read Aloud**: Click speaker icon again to stop if needed
3. **Copy**: Works with formatted text (preserves line breaks)
4. **Share**: On mobile, opens native share sheet
5. **Feedback**: Helps improve the chatbot (can be sent to backend)
6. **New Chat**: Useful for starting fresh conversations

---

## 🐛 Troubleshooting

### Voice Input Not Working?
- Use Chrome or Edge browser
- Check microphone permissions
- Ensure HTTPS (required for Speech API)

### Read Aloud Not Working?
- Check browser support for Speech Synthesis
- Try different browser
- Check system volume

### Share Not Working?
- Use HTTPS connection
- Check browser support
- Falls back to copy functionality

---

All features are now live and ready to use! 🎉

