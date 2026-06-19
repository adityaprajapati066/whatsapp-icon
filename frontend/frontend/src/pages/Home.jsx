import { useEffect, useState } from "react";
import axios from "axios";


function Home() {
  const [users, setUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    fetchUsers();
  }, []);


  const fetchUsers = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/users");

      setUsers(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const deleteUser = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/users/${id}`);

      setUsers(users.filter((user) => user._id !== id));
    } catch (error) {
      console.log(error);
    }
  };

  const fetchMessages = async (userId) => {
  try {

    const currentUser = JSON.parse(
      localStorage.getItem("user")
    );

    console.log("MY ID:", currentUser._id);
    console.log("OTHER ID:", userId);


    const res = await axios.get(
      `http://localhost:5000/api/messages/${currentUser._id}/${userId}`
    );


    console.log("API MESSAGE:", res.data);


    setMessages(res.data);


  } catch(error) {
    console.log(error);
  }
};

  const sendMessage = async () => {
    try {
      if (!selectedUser) {
        alert("Select a user first");
        return;
      }

      if (!message.trim()) {
        alert("Enter a message");
        return;
      }

      const currentUser = JSON.parse(localStorage.getItem("user") || "{}");

      await axios.post("http://localhost:5000/api/messages/send", {
        sender: currentUser._id,
        receiver: selectedUser._id,
        text: message,
      });

      setMessage("");
      fetchMessages(selectedUser._id);
    } catch (error) {
      console.log(error);
    }
  };

  return (

    <div className="h-screen flex">
      <div className="w-1/4 bg-green-700 text-white h-screen flex flex-col">
        <div className="p-4">

          <h1 className="text-3xl font-bold">WhatsApp</h1>
        </div>

        <div className="flex-1 overflow-y-auto px-3">
          {users.map((user) => (
            <div
              key={user._id}
              className="p-3 bg-green-600 rounded-lg mb-3 cursor-pointer hover:bg-green-500 flex justify-between items-center"
              onClick={() => {
                setSelectedUser(user);
                fetchMessages(user._id);
              }}
            >
              <span>{user.username}</span>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  console.log("Delete clicked", user._id);
                  deleteUser(user._id);
                }}
                className="bg-red-500 px-3 py-1 rounded text-white cursor-ponter"
              >
                X
              </button>
            </div>
          ))}
        </div>

        <div className="p-3">
          <button
            onClick={() => {
              localStorage.removeItem("token");
              localStorage.removeItem("user");
              window.location.href = "/";
            }}
            className="w-full bg-red-500 text-white py-3 rounded-lg"
          >
            LOGOUT
          </button>
        </div>
      </div>

      <div className="flex-1 flex flex-col">
        <div className="bg-gray-200 p-4">
          <h2 className="font-bold text-xl">
            {selectedUser ? selectedUser.username : "Select User"}
          </h2>
        </div>

<div className="flex-1 flex flex-col">


  
  <div className="flex-1 p-4 overflow-y-auto">

    {messages.map((msg) => {

      const currentUser = JSON.parse(
        localStorage.getItem("user") || "{}"
      );

      return (
        <div
          key={msg._id}
          className={`flex mb-2 ${
            msg.sender === currentUser._id
              ? "justify-end"
              : "justify-start"
          }`}
        >

          <div
            className={`p-3 rounded-lg max-w-xs text-white ${
              msg.sender === currentUser._id
                ? "bg-green-600"
                : "bg-gray-500"
            }`}
          >
            {msg.text}
          </div>

        </div>
      );

    })}

  </div>


  {/* Send Box */}
  {selectedUser && (
    <div className="p-4 flex gap-2 border-t">

      <input
        type="text"
        value={message}
        onChange={(e)=>setMessage(e.target.value)}
        placeholder="Type message..."
        className="border p-3 flex-1 rounded"
      />


      <button
        onClick={sendMessage}
        className="bg-green-600 text-white px-6 rounded"
      >
        Send
      </button>

    </div>
  )}

</div>
</div>   
</div>
)}; 

export default Home;

// const users = [
//   "Aditya",
//   "ram",
//   "Ashok"
// ];

// {
//   users.map((user) => (
//     <li key={user}>{user}</li>
//   ))
// }