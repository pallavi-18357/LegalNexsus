const chatbotToggler = document.querySelector(".chatbot-toggler");
const closeBtn = document.querySelector(".close-btn");
const chatbox = document.querySelector(".chatbox");
const chatInput = document.querySelector(".chat-input textarea");
const sendChatBtn = document.querySelector(".chat-input span");
let userMessage = null; // Variable to store user's message
const inputInitHeight = chatInput.scrollHeight;


// Format chat messages to display properly with line breaks, lists, and formatting
const formatChatMessage = (message) => {
  // Escape HTML special characters first
  let text = message
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
  
  // Convert line breaks to HTML
  text = text.replace(/\n/g, "<br>");
  
  // Format bullet points (lines starting with •)
  text = text.replace(/^•\s+(.+)$/gm, '<div class="list-item">• $1</div>');
  text = text.replace(/^·\s+(.+)$/gm, '<div class="list-item">• $1</div>');
  
  // Format numbered lists
  text = text.replace(/^(\d+)\.\s+(.+)$/gm, '<div class="list-item"><span class="list-number">$1.</span> $2</div>');
  
  // Format bold text (**text**)
  text = text.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
  
  // Format emphasized text (*text* or _text_)
  text = text.replace(/\*([^*]+)\*/g, '<em>$1</em>');
  text = text.replace(/_([^_]+)_/g, '<em>$1</em>');
  
  // Format headers with # (Markdown style)
  text = text.replace(/^### (.+)$/gm, '<div class="msg-heading-3">$1</div>');
  text = text.replace(/^## (.+)$/gm, '<div class="msg-heading-2">$1</div>');
  text = text.replace(/^# (.+)$/gm, '<div class="msg-heading-1">$1</div>');
  
  return text;
};

const createChatLi = (message, className) => {
  // Create a chat <li> element with passed message and className
  const chatLi = document.createElement("li");
  chatLi.classList.add("chat", `${className}`);

  // Get the current time and date
  const now = new Date();
  const timeString = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  const dateString = now.toLocaleDateString();

  let chatContent;
  if (className === "outgoing") {
    chatContent = `
      <p></p>
      <span class="timestamp">${timeString}, ${dateString}</span>
    `;
  } else {
    chatContent = `
      <div class="message-avatar"><img src="/static/img/chatbot-avatar.svg" alt="Bot"></div>
      <div class="message-content">
        <div class="message-actions">
          <i class="fa-solid fa-volume-high read-aloud-btn" title="Read Aloud"></i>
          <i class="fa-regular fa-copy copy-btn" title="Copy"></i>
          <i class="fa-regular fa-thumbs-up like-btn" title="Like"></i>
          <i class="fa-regular fa-thumbs-down dislike-btn" title="Dislike"></i>
          <i class="fa-solid fa-share-nodes share-btn" title="Share"></i>
          <div class="more-options">
            <i class="fa-solid fa-ellipsis-vertical more-btn" title="More Options"></i>
            <div class="more-menu">
              <button class="menu-item branch-chat-btn">
                <i class="fa-solid fa-code-branch"></i> Branch in New Chat
              </button>
            </div>
          </div>
        </div>
        <p></p>
        <span class="timestamp">${timeString}, ${dateString}</span>
      </div>
    `;
  }
  
  chatLi.innerHTML = chatContent;
  const messageP = chatLi.querySelector("p");
  if (messageP) {
    // Format message text properly with line breaks, lists, and formatting
    messageP.innerHTML = formatChatMessage(message);
  }

    // Add event listeners for incoming messages
  if (className === "incoming") {
    const readAloudBtn = chatLi.querySelector(".read-aloud-btn");
    const copyBtn = chatLi.querySelector(".copy-btn");
    const likeBtn = chatLi.querySelector(".like-btn");
    const dislikeBtn = chatLi.querySelector(".dislike-btn");
    const shareBtn = chatLi.querySelector(".share-btn");
    const moreBtn = chatLi.querySelector(".more-btn");

    if (readAloudBtn) {
      readAloudBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        const messageText = chatLi.querySelector("p").textContent;
        readAloud(messageText, readAloudBtn);
      });
    }
    if (copyBtn) {
      copyBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        const messageText = chatLi.querySelector("p").textContent;
        copyToClipboard(messageText);
      });
    }
    if (likeBtn) {
      likeBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        handleFeedback(chatLi, 'like');
      });
    }
    if (dislikeBtn) {
      dislikeBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        handleFeedback(chatLi, 'dislike');
      });
    }
    if (shareBtn) {
      shareBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        const messageText = chatLi.querySelector("p").textContent;
        shareMessage(messageText);
      });
    }
    if (moreBtn) {
      moreBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        toggleMoreMenu(e);
      });
    }
    if (copyBtn) {
      copyBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        copyToClipboard(message);
      });
    }
  }

  return chatLi; // return chat <li> element
}

const Ques_suggest = document.getElementsByClassName("Ques_suggest");

// Loop through each element in the collection
for (let i = 0; i < Ques_suggest.length; i++) {
  Ques_suggest[i].addEventListener("click", async () => {
    // alert("Hey, you clicked");
    chatInput.value = Ques_suggest[i].textContent.trim();
    handleChat();
  });
}


const handleChat = () => {
  userMessage = chatInput.value.trim(); // Get user entered message and remove extra whitespace
  if (!userMessage) return;

  document.querySelector(".suggestion").style.display = "flex"
  document.querySelector(".suggestion").style.flexDirection = "column"
  document.querySelector(".suggestion").classList.add("active")
  document.querySelector(".welcome").style.display = "none"
  document.querySelector(".suggest").style.display = "none"

  // Clear the input textarea and set its height to default
  chatInput.value = "";
  chatInput.style.height = `${inputInitHeight}px`;

  // Append the user's message to the chatbox
  chatbox.appendChild(createChatLi(userMessage, "outgoing"));
  chatbox.scrollTo(0, chatbox.scrollHeight);

  fetch('/chat', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ query: userMessage }) // Send userMessage to backend
  })
    .then(response => response.json())
    .then(data => {
      // Process the result to handle escaped newlines properly
      let finalResult = data.result;
      if (typeof finalResult !== 'string') {
        finalResult = String(finalResult);
      }
      // Convert escaped newlines to actual newlines
      finalResult = finalResult.replace(/\\n/g, '\n');
      
      const incomingChatLi = createChatLi(finalResult, "incoming");
      chatbox.appendChild(incomingChatLi);
      chatbox.scrollTo(0, chatbox.scrollHeight);  // Scroll to bottom of chat
    })
    .catch(error => {
      console.error('Error:', error);
      const errorMessage = "Sorry, I encountered an error. Please try again.";
      const errorChatLi = createChatLi(errorMessage, "incoming");
      chatbox.appendChild(errorChatLi);
      chatbox.scrollTo(0, chatbox.scrollHeight);
    });
}


chatInput.addEventListener("input", () => {
  // Adjust the height of the input textarea based on its content
  chatInput.style.height = `${inputInitHeight}px`;
  chatInput.style.height = `${chatInput.scrollHeight}px`;
});

chatInput.addEventListener("keydown", (e) => {
  // If Enter key is pressed without Shift key and the window 
  // width is greater than 800px, handle the chat
  if (e.key === "Enter" && !e.shiftKey && window.innerWidth > 800) {
    e.preventDefault();
    handleChat();
  }
});

sendChatBtn.addEventListener("click", handleChat);
closeBtn.addEventListener("click", () => document.body.classList.remove("show-chatbot"));
chatbotToggler.addEventListener("click", () => document.body.classList.toggle("show-chatbot"));

// Initialize voice input button
micButton = document.querySelector("#speak");
if (micButton) {
  micButton.addEventListener("click", toggleVoiceInput);
}

// Voice Input (Dictate) functionality
let isListening = false;
let recognition = null;

// Initialize Web Speech API
if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  recognition = new SpeechRecognition();
  recognition.continuous = false;
  recognition.interimResults = false;
  recognition.lang = 'en-US';

  recognition.onresult = (event) => {
    const transcript = event.results[0][0].transcript;
    chatInput.value = transcript;
    chatInput.style.height = `${inputInitHeight}px`;
    chatInput.style.height = `${chatInput.scrollHeight}px`;
    isListening = false;
    updateMicButton();
  };

  recognition.onerror = (event) => {
    console.error('Speech recognition error:', event.error);
    isListening = false;
    updateMicButton();
  };

  recognition.onend = () => {
    isListening = false;
    updateMicButton();
  };
}

// Voice input button - will be initialized after DOM loads
let micButton = null;

function toggleVoiceInput() {
  if (!recognition) {
    alert("Speech recognition is not supported in your browser. Please use Chrome or Edge.");
    return;
  }

  if (isListening) {
    recognition.stop();
    isListening = false;
  } else {
    recognition.start();
    isListening = true;
  }
  updateMicButton();
}

function updateMicButton() {
  if (micButton) {
    if (isListening) {
      micButton.classList.remove("fa-microphone");
      micButton.classList.add("fa-microphone-slash");
      micButton.style.color = "#ef4444";
    } else {
      micButton.classList.remove("fa-microphone-slash");
      micButton.classList.add("fa-microphone");
      micButton.style.color = "#64748b";
    }
  }
}

// Read Aloud functionality
let currentUtterance = null;
let isReading = false;
let currentReadingBtn = null;
let currentReadingMessage = null;

function readAloud(text, buttonElement) {
  // Clean text - remove extra whitespace and newlines
  const cleanText = text.trim().replace(/\s+/g, ' ');
  
  // If clicking the same button that's currently reading, stop
  if (isReading && currentReadingBtn === buttonElement && speechSynthesis.speaking) {
    speechSynthesis.cancel();
    isReading = false;
    currentReadingBtn = null;
    currentReadingMessage = null;
    updateReadAloudButton(buttonElement, false);
    return;
  }

  // Stop any currently playing speech from other messages
  if (speechSynthesis.speaking) {
    speechSynthesis.cancel();
    if (currentReadingBtn && currentReadingBtn !== buttonElement) {
      updateReadAloudButton(currentReadingBtn, false);
    }
  }

  // Check if Speech Synthesis is available
  if (!('speechSynthesis' in window)) {
    showToast("Text-to-speech is not supported in your browser.");
    return;
  }

  // Start new speech
  currentUtterance = new SpeechSynthesisUtterance(cleanText);
  currentUtterance.lang = 'en-US';
  currentUtterance.rate = 0.9;
  currentUtterance.pitch = 1;
  currentUtterance.volume = 1;

  currentUtterance.onstart = () => {
    isReading = true;
    currentReadingBtn = buttonElement;
    currentReadingMessage = cleanText;
    updateReadAloudButton(buttonElement, true);
  };

  currentUtterance.onend = () => {
    isReading = false;
    currentReadingBtn = null;
    currentReadingMessage = null;
    updateReadAloudButton(buttonElement, false);
  };

  currentUtterance.onerror = (event) => {
    console.error('Speech error:', event);
    isReading = false;
    currentReadingBtn = null;
    currentReadingMessage = null;
    updateReadAloudButton(buttonElement, false);
    showToast("Error reading text. Please try again.");
  };

  try {
    speechSynthesis.speak(currentUtterance);
  } catch (error) {
    console.error('Error starting speech:', error);
    showToast("Could not start text-to-speech. Please try again.");
    updateReadAloudButton(buttonElement, false);
  }
}

function updateReadAloudButton(buttonElement, isActive) {
  if (!buttonElement) return;
  
  if (isActive) {
    buttonElement.classList.remove("fa-volume-high");
    buttonElement.classList.add("fa-volume-xmark");
    buttonElement.classList.add("active");
    buttonElement.style.color = "#ef4444";
    buttonElement.title = "Stop Reading";
  } else {
    buttonElement.classList.remove("fa-volume-xmark");
    buttonElement.classList.remove("active");
    buttonElement.classList.add("fa-volume-high");
    buttonElement.style.color = "#64748b";
    buttonElement.title = "Read Aloud";
  }
}

// Copy to Clipboard
function copyToClipboard(text) {
  navigator.clipboard.writeText(text).then(() => {
    showToast("Copied to clipboard!");
  }).catch(err => {
    console.error('Failed to copy:', err);
    // Fallback for older browsers
    const textArea = document.createElement("textarea");
    textArea.value = text;
    document.body.appendChild(textArea);
    textArea.select();
    document.execCommand("copy");
    document.body.removeChild(textArea);
    showToast("Copied to clipboard!");
  });
}

// Feedback system
function handleFeedback(chatElement, type) {
  const likeBtn = chatElement.querySelector(".like-btn");
  const dislikeBtn = chatElement.querySelector(".dislike-btn");
  
  const isLiked = likeBtn.classList.contains("fa-solid");
  const isDisliked = dislikeBtn.classList.contains("fa-solid");

  if (type === 'like') {
    // Toggle like - if already liked, remove like
    if (isLiked) {
      likeBtn.classList.remove("fa-solid");
      likeBtn.classList.add("fa-regular");
      likeBtn.style.color = "";
      chatElement.dataset.feedback = "";
      showToast("Like removed");
    } else {
      likeBtn.classList.remove("fa-regular");
      likeBtn.classList.add("fa-solid");
      likeBtn.style.color = "#10b981";
      // Remove dislike if active
      if (isDisliked) {
        dislikeBtn.classList.remove("fa-solid");
        dislikeBtn.classList.add("fa-regular");
        dislikeBtn.style.color = "";
      }
      chatElement.dataset.feedback = "like";
      showToast("Thank you for your feedback! 👍");
    }
  } else {
    // Toggle dislike - if already disliked, remove dislike
    if (isDisliked) {
      dislikeBtn.classList.remove("fa-solid");
      dislikeBtn.classList.add("fa-regular");
      dislikeBtn.style.color = "";
      chatElement.dataset.feedback = "";
      showToast("Dislike removed");
    } else {
      dislikeBtn.classList.remove("fa-regular");
      dislikeBtn.classList.add("fa-solid");
      dislikeBtn.style.color = "#ef4444";
      // Remove like if active
      if (isLiked) {
        likeBtn.classList.remove("fa-solid");
        likeBtn.classList.add("fa-regular");
        likeBtn.style.color = "";
      }
      chatElement.dataset.feedback = "dislike";
      showToast("Thank you for your feedback! 👎");
    }
  }
}

// Share functionality
function shareMessage(text) {
  if (navigator.share) {
    navigator.share({
      title: 'LegalNexus Chat Response',
      text: text,
      url: window.location.href
    }).catch(err => console.log('Error sharing:', err));
  } else {
    // Fallback: copy to clipboard
    copyToClipboard(text);
    showToast("Message copied! Share it manually.");
  }
}

// More Options Menu with proper toggle
function toggleMoreMenu(event) {
  event.stopPropagation();
  const moreOptions = event.target.closest('.more-options');
  if (!moreOptions) return;
  
  const moreMenu = moreOptions.querySelector('.more-menu');
  if (!moreMenu) return;
  
  const allMenus = document.querySelectorAll('.more-menu');
  
  // Check if this menu is already open
  const isOpen = moreMenu.classList.contains('show');
  
  // Close all menus first
  allMenus.forEach(menu => {
    menu.classList.remove('show');
  });
  
  // Toggle this menu - if it was closed, open it; if open, it's already closed above
  if (!isOpen) {
    moreMenu.classList.add('show');
  }
}

// Handle branch new chat button clicks (event delegation)
document.addEventListener('click', (e) => {
  if (e.target.closest('.branch-chat-btn')) {
    branchNewChat();
  }
});

// Close menus when clicking outside
document.addEventListener('click', (e) => {
  if (!e.target.closest('.more-options') && !e.target.closest('.more-menu')) {
    document.querySelectorAll('.more-menu').forEach(menu => {
      menu.classList.remove('show');
    });
  }
});

// Also close menu when clicking a menu item
document.addEventListener('click', (e) => {
  if (e.target.closest('.menu-item')) {
    setTimeout(() => {
      document.querySelectorAll('.more-menu').forEach(menu => {
        menu.classList.remove('show');
      });
    }, 100);
  }
});

// Branch in New Chat
function branchNewChat() {
  if (confirm("Start a new chat? Current conversation will be cleared.")) {
    chatbox.innerHTML = '';
    document.querySelector(".suggestion").style.display = "none";
    document.querySelector(".suggestion").classList.remove("active");
    document.querySelector(".welcome").style.display = "block";
    document.querySelector(".suggest").style.display = "flex";
    showToast("New chat started!");
  }
}

// Toast notification
function showToast(message) {
  // Remove existing toast
  const existingToast = document.querySelector('.toast');
  if (existingToast) {
    existingToast.remove();
  }

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = message;
  document.body.appendChild(toast);

  setTimeout(() => {
    toast.classList.add('show');
  }, 10);

  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 300);
  }, 2000);
}