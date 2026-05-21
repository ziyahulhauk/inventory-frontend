import { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import axios from "axios";

import {
  FaUser,
  FaLock,
  FaSave,
  FaMoon,
  FaBell,
  FaShieldAlt,
  FaGlobe,
  FaTrash,
} from "react-icons/fa";

function Settings() {
  const [open, setOpen] = useState(window.innerWidth >= 1024);

  const [lang, setLang] = useState("en");

  const [user, setUser] = useState({ name: "", email: "" });

  const [passwords, setPasswords] = useState({
    oldPassword: "",
    newPassword: "",
  });

  const [settings, setSettings] = useState({
    notifications: true,
    darkMode: true,
  });

  useEffect(() => {
    const localUser = JSON.parse(localStorage.getItem("user"));
    if (localUser) {
      setUser({
        name: localUser.name || "",
        email: localUser.email || "",
      });
    }
  }, []);

  // 🌍 TRANSLATION OBJECT
  const t = {
    en: {
      title: "Settings Panel",
      profile: "Profile Settings",
      security: "Security",
      notifications: "Notifications",
      appearance: "Appearance",
      more: "More Settings",
      name: "Name",
      email: "Email",
      save: "Save Profile",
      updatePassword: "Update Password",
      oldPass: "Old Password",
      newPass: "New Password",
      emailNoti: "Email Notifications",
      darkMode: "Dark Mode",
      clearCache: "Clear Cache",
      reset: "Reset Settings",
    },

    hi: {
      title: "सेटिंग्स पैनल",
      profile: "प्रोफ़ाइल सेटिंग्स",
      security: "सुरक्षा",
      notifications: "सूचनाएं",
      appearance: "दिखावट",
      more: "अन्य सेटिंग्स",
      name: "नाम",
      email: "ईमेल",
      save: "प्रोफ़ाइल सेव करें",
      updatePassword: "पासवर्ड अपडेट करें",
      oldPass: "पुराना पासवर्ड",
      newPass: "नया पासवर्ड",
      emailNoti: "ईमेल सूचनाएं",
      darkMode: "डार्क मोड",
      clearCache: "कैश साफ करें",
      reset: "रीसेट सेटिंग्स",
    },

    ta: {
      title: "அமைப்புகள்",
      profile: "சுயவிவர அமைப்புகள்",
      security: "பாதுகாப்பு",
      notifications: "அறிவிப்புகள்",
      appearance: "தோற்றம்",
      more: "மேலும் அமைப்புகள்",
      name: "பெயர்",
      email: "மின்னஞ்சல்",
      save: "சேமிக்கவும்",
      updatePassword: "கடவுச்சொல் மாற்று",
      oldPass: "பழைய கடவுச்சொல்",
      newPass: "புதிய கடவுச்சொல்",
      emailNoti: "மின்னஞ்சல் அறிவிப்புகள்",
      darkMode: "இருண்ட முறை",
      clearCache: "கேச் அழிக்கவும்",
      reset: "மீட்டமை",
    },
  };

  const tr = t[lang];

  return (
    <div className="flex bg-[#030712] min-h-screen text-white">

      <Sidebar open={open} setOpen={setOpen} />

      <div className="flex-1 flex flex-col">

        <Navbar setOpen={setOpen} />

        <div className="p-4 sm:p-6 space-y-6 lg:ml-72">

          {/* LANGUAGE SELECTOR */}
          <div className="flex gap-3">
            <button onClick={() => setLang("en")} className="px-3 py-1 bg-white/10 rounded">English</button>
            <button onClick={() => setLang("hi")} className="px-3 py-1 bg-white/10 rounded">Hindi</button>
            <button onClick={() => setLang("ta")} className="px-3 py-1 bg-white/10 rounded">Tamil</button>
          </div>

          {/* TITLE */}
          <h1 className="text-3xl font-bold">{tr.title}</h1>

          {/* PROFILE */}
          <div className="bg-white/5 border border-white/10 rounded-2xl p-6 space-y-3">

            <h2 className="flex items-center gap-2 text-lg">
              <FaUser className="text-emerald-400" />
              {tr.profile}
            </h2>

            <input
              value={user.name}
              onChange={(e) =>
                setUser({ ...user, name: e.target.value })
              }
              placeholder={tr.name}
              className="w-full p-3 rounded-xl bg-black/30 border border-white/10"
            />

            <input
              value={user.email}
              onChange={(e) =>
                setUser({ ...user, email: e.target.value })
              }
              placeholder={tr.email}
              className="w-full p-3 rounded-xl bg-black/30 border border-white/10"
            />

            <button className="px-4 py-2 bg-emerald-500 rounded-xl">
              {tr.save}
            </button>
          </div>

          {/* SECURITY */}
          <div className="bg-white/5 border border-white/10 rounded-2xl p-6 space-y-3">

            <h2>{tr.security}</h2>

            <input
              type="password"
              placeholder={tr.oldPass}
              className="w-full p-3 rounded-xl bg-black/30 border border-white/10"
            />

            <input
              type="password"
              placeholder={tr.newPass}
              className="w-full p-3 rounded-xl bg-black/30 border border-white/10"
            />

            <button className="px-4 py-2 bg-cyan-500 rounded-xl">
              {tr.updatePassword}
            </button>
          </div>

          {/* NOTIFICATIONS */}
          <div className="bg-white/5 border border-white/10 rounded-2xl p-6">

            <h2>{tr.notifications}</h2>

            <div className="flex justify-between mt-3">
              <p>{tr.emailNoti}</p>
              <input type="checkbox" />
            </div>

          </div>

          {/* APPEARANCE */}
          <div className="bg-white/5 border border-white/10 rounded-2xl p-6">

            <h2>{tr.appearance}</h2>

            <div className="flex justify-between mt-3">
              <p>{tr.darkMode}</p>
              <input type="checkbox" />
            </div>

          </div>

          {/* MORE */}
          <div className="bg-white/5 border border-white/10 rounded-2xl p-6">

            <h2>{tr.more}</h2>

            <div className="flex gap-3 mt-3">

              <button className="px-3 py-2 bg-red-500/20 text-red-400 rounded">
                {tr.clearCache}
              </button>

              <button className="px-3 py-2 bg-yellow-500/20 text-yellow-300 rounded">
                {tr.reset}
              </button>

            </div>

          </div>

        </div>
      </div>
    </div>
  );
}

export default Settings;