import React, { useState, useEffect } from 'react';
import {
  Search,
  MessageSquare,
  Send,
  Archive,
  Star,
  Trash2,
  MoreVertical,
} from 'lucide-react';

// Import Firebase dependencies
import { db } from "../firebaseConfig";
import { collection, query, where, onSnapshot, orderBy, addDoc, doc, getDoc } from "firebase/firestore";

// Helper function to create the chat ID
const getChatId = (currentUserId, otherUserId) => {
  const sortedIds = [currentUserId, otherUserId].sort();
  return `${sortedIds[0]}_${sortedIds[1]}`;
};

// **IMPORTANT: Replace with your actual admin/seller user ID**
const SELLER_ID = 'WW2RyUUWnYgXJL52UboNEG4aqQ33'; 

export default function Messages() {
  const [conversations, setConversations] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [messages, setMessages] = useState([]);
  const [message, setMessage] = useState('');

  // 1. Fetch all conversations for the seller
  useEffect(() => {
    // We get all chat documents where the sellerId is the current user's ID
    const q = query(
      collection(db, 'chats'),
      where('sellerId', '==', SELLER_ID)
    );

    const unsubscribe = onSnapshot(q, async (querySnapshot) => {
      const chatDocs = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));

      // For each chat, we need to get the user's profile to display their name and avatar
      const conversationsWithUsers = await Promise.all(
        chatDocs.map(async (chat) => {
          const userId = chat.userId;
          // IMPORTANT: This assumes you have a 'users' collection to store user profiles
          const userDoc = await getDoc(doc(db, 'users', userId)); 
          const userData = userDoc.exists() 
            ? userDoc.data() 
            : { name: 'Unknown User', avatar: 'https://placehold.co/40x40/E7E5E4/FFFFFF?text=?' };
          return {
            ...chat,
            userData: {
              ...userData,
              id: userId, // Ensure the user ID is part of the object
            },
          };
        })
      );
      
      setConversations(conversationsWithUsers);
      
      // Select the first conversation by default if none is selected
      if (!selectedUser && conversationsWithUsers.length > 0) {
        setSelectedUser(conversationsWithUsers[0].userData);
      }
    });

    return () => unsubscribe();
  }, [selectedUser]);

  // 2. Listen for messages in the selected conversation
  useEffect(() => {
    if (!selectedUser) return;

    const chatId = getChatId(SELLER_ID, selectedUser.id);
    const q = query(
      collection(db, 'chats', chatId, 'messages'),
      orderBy('timestamp')
    );

    const unsubscribe = onSnapshot(q, (querySnapshot) => {
      const msgs = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
        // Convert Firebase Timestamp to a readable date
        timestamp: doc.data().timestamp?.toDate()
      }));
      setMessages(msgs);
    });

    return () => unsubscribe();
  }, [selectedUser]);

  // 3. Send a new message to the chat
  const handleSendMessage = async () => {
    if (message.trim() && selectedUser) {
      const chatId = getChatId(SELLER_ID, selectedUser.id);
      const messagesRef = collection(db, 'chats', chatId, 'messages');

      await addDoc(messagesRef, {
        senderId: SELLER_ID,
        text: message.trim(),
        timestamp: new Date(), // Using a new Date object will be converted to a Firestore Timestamp
      });

      setMessage('');
    }
  };

  // Helper function to format timestamp
  const formatTime = (date) => {
    if (!date) return '';
    const now = new Date();
    const diffHours = (now.getTime() - date.getTime()) / (1000 * 60 * 60);

    if (diffHours < 24) {
      return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    } else if (diffHours < 48) {
      return 'Yesterday';
    } else {
      return date.toLocaleDateString();
    }
  };

  return (
    <div className="flex flex-col h-full bg-gray-50 font-sans">
      <div className="flex flex-1 overflow-hidden rounded-xl shadow-lg m-6 bg-white">
        {/* Left Sidebar - Message List */}
        <div className="w-80 border-r border-gray-200 flex flex-col">
          <div className="p-4 border-b border-gray-200">
            <h2 className="text-xl font-bold text-[#2C1810]">Messages</h2>
            <div className="relative mt-4">
              <input
                type="text"
                placeholder="Search messages..."
                className="w-full pl-10 pr-4 py-2 rounded-lg bg-gray-100 text-sm border border-gray-300 focus:outline-none focus:ring-1 focus:ring-[#8B5E3C]"
              />
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            </div>
          </div>
          <div className="flex-1 overflow-y-auto">
            {conversations.length > 0 ? (
              conversations.map((chat) => (
                <div
                  key={chat.id}
                  onClick={() => setSelectedUser(chat.userData)}
                  className={`flex items-center gap-3 p-4 border-b border-gray-100 cursor-pointer transition-colors duration-200 ${
                    selectedUser?.id === chat.userData.id ? 'bg-[#EDE7E0] border-l-4 border-[#A67B5B]' : 'hover:bg-gray-50'
                  }`}
                >
                  <img
                    src={chat.userData.avatar}
                    alt={chat.userData.name}
                    className="w-10 h-10 rounded-full object-cover"
                  />
                  <div className="flex-1 overflow-hidden">
                    <h4 className="text-sm font-semibold truncate text-gray-700">
                      {chat.userData.name}
                    </h4>
                    <p className="text-xs truncate text-gray-500">
                      {chat.lastMessage || "No messages yet."}
                    </p>
                  </div>
                  <div className="flex-shrink-0 text-right">
                    <span className="text-xs text-gray-400">{formatTime(chat.lastMessageTimestamp?.toDate())}</span>
                  </div>
                </div>
              ))
            ) : (
              <div className="p-4 text-center text-gray-500">
                No active conversations.
              </div>
            )}
          </div>
        </div>

        {/* Right Pane - Message Content */}
        <div className="flex-1 flex flex-col">
          {selectedUser ? (
            <>
              {/* Header */}
              <div className="flex items-center justify-between p-4 border-b border-gray-200">
                <div className="flex items-center gap-3">
                  <img
                    src={selectedUser.avatar}
                    alt={selectedUser.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <h3 className="text-lg font-bold text-[#2C1810]">
                      {selectedUser.name}
                    </h3>
                    <p className="text-sm text-gray-500">
                      Active
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-gray-500">
                  <button className="p-2 rounded-full hover:bg-gray-100"><Star size={20} /></button>
                  <button className="p-2 rounded-full hover:bg-gray-100"><Archive size={20} /></button>
                  <button className="p-2 rounded-full hover:bg-gray-100"><Trash2 size={20} /></button>
                  <button className="p-2 rounded-full hover:bg-gray-100"><MoreVertical size={20} /></button>
                </div>
              </div>

              {/* Chat History */}
              <div className="flex-1 p-6 overflow-y-auto space-y-4">
                {messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex ${msg.senderId === SELLER_ID ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-xs p-3 rounded-xl ${
                        msg.senderId === SELLER_ID 
                          ? 'bg-[#A67B5B] text-white rounded-br-none' 
                          : 'bg-gray-100 text-gray-800 rounded-bl-none'
                      }`}
                    >
                      <p className="text-sm">{msg.text}</p>
                      <span className="block mt-1 text-xs text-right opacity-70">
                        {formatTime(msg.timestamp)}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Message Input */}
              <div className="p-4 border-t border-gray-200 flex items-center gap-3">
                <input
                  type="text"
                  placeholder="Type a message..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                  className="flex-1 p-3 rounded-full bg-gray-100 text-sm border border-gray-300 focus:outline-none focus:ring-1 focus:ring-[#8B5E3C]"
                />
                <button
                  onClick={handleSendMessage}
                  className="bg-[#A67B5B] text-white p-3 rounded-full hover:bg-[#8B5E3C] transition-colors duration-200"
                >
                  <Send size={20} />
                </button>
              </div>
            </>
          ) : (
            <div className="flex flex-1 items-center justify-center text-gray-400">
              <div className="text-center">
                <MessageSquare size={48} className="mx-auto" />
                <p className="mt-4 text-lg">Select a conversation to view messages</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
