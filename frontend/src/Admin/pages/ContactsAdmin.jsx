import React, { useState } from 'react';
import Header from "../components/reuseables/Header";
import { SideBar } from "../components/reuseables/SideBar";
import { SidebarItem } from "../components/SideBarItem";
import { Link } from "react-router-dom";
import { Home, Users, NotebookText, Mail, LogOut, Trash2, Eye, MailOpen, MailCheck } from 'lucide-react';
import MessageDetailModal from '../components/reuseables/modals/MessageDetailModal';

const initialMessages = [
  { id: 1, name: "Mary", email: "mary@example.com", message: "Loved your recipes! I tried the Chicken Curry and it was a hit with my family. Can't wait to see what you post next!", isRead: false },
  { id: 2, name: "James", email: "james@example.com", message: "Hello, I'm a passionate home cook and would love to submit my own recipe to your site. What's the best way to do that? Do you have a submission form?", isRead: false },
  { id: 3, name: "Alice", email: "alice@example.com", message: "Just wanted to say thank you for all the fantastic recipe ideas! Your website is a daily inspiration for me.", isRead: true },
];

const ContactsAdmin = () => {
  const [messages, setMessages] = useState(initialMessages);
  const [viewingMessage, setViewingMessage] = useState(null);

  // Function to delete a message
  const deleteMessage = (id) => {
    if (window.confirm("Are you sure you want to delete this message?")) {
      setMessages(messages.filter(msg => msg.id !== id));
    }
  };

  // Function to toggle the read status of a message
  const toggleReadStatus = (id) => {
    setMessages(
      messages.map(msg =>
        msg.id === id ? { ...msg, isRead: !msg.isRead } : msg
      )
    );
  };

  return (
    
    <div className="flex bg-gray-900 min-h-screen">
      <SideBar>
        <Link to={'/dashboard'}> <SidebarItem icon={<Home size={20} />} text="Dashboard" /></Link>
        <Link to={'/users'}> <SidebarItem icon={<Users size={20} />} text="Users" /> </Link>
        <Link to={'/recipes'}> <SidebarItem icon={<NotebookText size={20} />} text="Recipes" alert /> </Link>
        <Link to={'/contact'}> <SidebarItem icon={<Mail size={20} />} text="Contact" active /> </Link>
        <hr className="my-3 border-slate-700" />
        <Link to={'/admin-logout'}> <SidebarItem icon={<LogOut size={20} />} text="Log out" /></Link>
      </SideBar>

      <div className="flex-1  ml-64  w-[68%]  pt-6 ">
        <Header  />
        
        <h1 className="text-3xl font-bold text-sky-400 mt-4 mb-6">Contact Messages</h1>
        
        <ul className="space-y-4">
          {messages.length > 0 ? (
            messages.map((msg) => (
              <li
                key={msg.id}
                className={`flex justify-between items-center bg-slate-800 p-5 rounded-xl shadow-lg border border-slate-700 transition ${!msg.isRead ? 'bg-slate-700 border-sky-500' : ''}`}
              >
                <div className="flex-1">
                  <h2 className={`font-semibold text-lg ${!msg.isRead ? 'text-white' : 'text-gray-300'}`}>
                    {msg.name} - <span className="text-sm text-gray-400">{msg.email}</span>
                  </h2>
                  <p className={`mt-2 text-gray-400 truncate ${!msg.isRead ? 'font-medium' : ''}`}>
                    {msg.message}
                  </p>
                </div>
                
                <div className="flex items-center space-x-3 ml-4">
                  {/* View Button */}
                  <button
                    onClick={() => setViewingMessage(msg)}
                    className="text-gray-400 hover:text-sky-400 transition"
                    title="View Message"
                  >
                    <Eye size={20} />
                  </button>
                  
                  {/* Mark as Read/Unread Button */}
                  <button
                    onClick={() => toggleReadStatus(msg.id)}
                    className="text-gray-400 hover:text-green-500 transition"
                    title={msg.isRead ? "Mark as Unread" : "Mark as Read"}
                  >
                    {msg.isRead ? <MailOpen size={20} /> : <MailCheck size={20} />}
                  </button>
                  
                  {/* Delete Button */}
                  <button
                    onClick={() => deleteMessage(msg.id)}
                    className="text-gray-400 hover:text-red-500 transition"
                    title="Delete Message"
                  >
                    <Trash2 size={20} />
                  </button>
                </div>
              </li>
            ))
          ) : (
            <p className="text-gray-400 text-center text-lg mt-8">No new messages.</p>
          )}
        </ul>

        {/* Message Detail Modal (conditionally rendered) */}
        {viewingMessage && (
          <MessageDetailModal
            message={viewingMessage}
            onClose={() => setViewingMessage(null)}
          />
        )}
      </div>
    </div>
  );
};

export default ContactsAdmin;

// import Header from "../components/reuseables/Header";
// import { SideBar } from "../components/reuseables/SideBar";
// import { SidebarItem } from "../components/SideBarItem";
// import { Link } from "react-router-dom";
// import {Home,Users,NotebookText,Mail, LogOut,} from 'lucide-react';

// const ContactsAdmin = () => {
//   const messages = [
//     { name: "Mary", email: "mary@example.com", message: "Loved your recipes!" },
//     { name: "James", email: "james@example.com", message: "How can I submit my own recipe?" },
//   ];

//   return (
//     <div>
//         <SideBar>
//      <Link to={'/dashboard'}> <SidebarItem icon={<Home size={20} />} text="Dashboard" active /></Link>
//        <Link to={'/users'}> <SidebarItem icon={<Users size={20} />} text="Users" /> </Link> 
//         <Link to={'/recipes'}> <SidebarItem icon={<NotebookText size={20} />} text="Recipes" alert /> </Link>
//         <Link to={'/contact'}> <SidebarItem icon={<Mail size={20} />} text="Contact" /> </Link>
//         <hr className="my-3 border-slate-700" />
//        <Link to={'/admin-logout'}>  <SidebarItem icon={<LogOut size={20} />} text="Log out" /></Link>
//       </SideBar>

//     <div className="ml-64 p-6 bg-gray-100 min-h-screen">
//         <Header/>
//       <h1 className="text-3xl font-bold text-blue-900 mb-4">Contact Messages</h1>
//       <ul className="space-y-4">
//         {messages.map((msg, i) => (
//           <li key={i} className="bg-white p-5 rounded-xl shadow">
//             <h2 className="font-semibold text-lg text-gray-800">{msg.name} - <span className="text-sm text-gray-500">{msg.email}</span></h2>
//             <p className="mt-2 text-gray-700">{msg.message}</p>
//           </li>
//         ))}
//       </ul>
//     </div>
//     </div>
//   );
// };

// export default ContactsAdmin;
