import React, { useEffect, useState } from "react";
import GiftOpen from "../assets/GiftOpen.png";
import GiftClose from "../assets/GiftClose.png";
import axios from "axios";

function HomePage() {

    const apiUrl = import.meta.env.VITE_API_URL;
    const [giftStatus, setGiftStatus] = useState(null);
    const [selectedSlot, setSelectedSlot] = useState(null);
    const [showModal, setShowModal] = useState(false);
    const [timeLeft, setTimeLeft] = useState(45);

    const slotQuestions = {
        Box1: "What stops hackers from entering a system without permission?",
        Box2: "Which Python keyword is used to start a loop that runs until a condition is false ?",
        Box3: "In CSS, which property controls the space inside an element?",
        Box4: "In SQL, which command is used to remove all rows from a table but keep the table structure?",
        Box5: "What is the name of a private network inside a home or office?",
        Box6: "Which term describes storing and accessing data over the internet instead of local storage?",
        Box7: "Which operating system is open-source and widely used for servers?",
        Box8: "Which Python library is used to create graphs and visualizations?",
        Box9: "Which Indian movie became the first to gross over ₹1000 crore worldwide?",
        Box10: "Who is known as the Missile Man of India?",
        Box11: "Who was the first Mughal emperor of India?",
        Box12: "Which is the largest desert in the world?",
        Box13: "I have keys but no locks, I have space but no room, you can enter but can’t go outside. What am I?",
        Box14: "In the cartoon Tom and Jerry, what is the name of the dog who often troubles Tom?",
        Box15: "Which Indian athlete won gold in Javelin Throw at the Tokyo 2020 Olympics?",
    };

    const labels = [
        "Cyber Security",
        "Python",
        "Web Development ",
        "Database",
        "Networking",
        "Cloud Computing",
        "Operating System",
        "Data Science ",
        "Movies",
        "General Knowledge",
        "History",
        "Geography",
        "Logical Puzzle",
        "Entertainment",
        "Olympics"
    ]

    useEffect(() => {
        const fetchGiftStatus = async () => {
            try {
                const response = await axios.get(`${apiUrl}/fetchGiftStatus`);
                if (response.data.giftStatus.length > 0) {
                    setGiftStatus(response.data.giftStatus[0]);
                }
            } catch (err) {
                console.error("Error fetching gift status : ", err);
            }
        };
        fetchGiftStatus();
    }, [apiUrl]);

    const handleSlotClick = async (slotKey) => {
        try {
            if (!giftStatus[slotKey]) {
                await axios.put(`${apiUrl}/updateGiftStatus`, { slot: slotKey });
                setGiftStatus((prev) => ({ ...prev, [slotKey]: true }));
            }
            setSelectedSlot(slotKey);
            setShowModal(true);
            setTimeLeft(45);
        } catch (err) {
            console.error("Error updating slot:", err);
        }
    }

    useEffect(() => {
        let timer;
        if (showModal) {
            timer = setInterval(() => {
                setTimeLeft((prev) => {
                    if (prev <= 1) {
                        clearInterval(timer);
                        setShowModal(false);
                        return 0;
                    }
                    return prev - 1;
                });
            }, 1000);
        }
        return () => clearInterval(timer);
    }, [showModal]);

    if (!giftStatus) {
        return (
            <div className="flex items-center justify-center h-screen bg-gradient-to-br from-indigo-50 to-slate-100">
                <p className="text-lg font-semibold text-indigo-600 animate-pulse">
                    Loading Symposium data...
                </p>
            </div>
        )
    }

    const revealed = Object.keys(slotQuestions).filter((key) => giftStatus[key]).length;

    return (
        <div className="min-h-screen w-full bg-gradient-to-br from-cyan-50 via-white to-blue-100 flex flex-col items-center p-12">

            {/* Header */}
            <header className="text-center max-w-2xl">
                <h1 className="text-4xl font-extrabold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent drop-shadow-sm">
                    🎓 Symposium Challenge 2025
                </h1>
                <p className="text-gray-600 mt-4 text-lg">
                    Unlock your challenge by opening a gift box
                </p>
                <div className="mt-6">
                    <div className="flex justify-center gap-2 mb-3">
                        {Array.from({ length: 15 }).map((_, i) => (
                            <span
                                key={i}
                                className={`w-3.5 h-3.5 rounded-full transition-all ${i < revealed ? "bg-indigo-500" : "bg-gray-300"
                                    }`}
                            ></span>
                        ))}
                    </div>
                    <p className="text-sm text-gray-500 font-medium">
                        {revealed} of 15 challenges unlocked
                    </p>
                </div>
            </header>

            {/* Gift Grid */}
            <div className="mt-16 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-10">
                {Object.keys(slotQuestions).map((box, idx) => (
                    <div
                        key={box}
                        onClick={() => handleSlotClick(box)}
                        className="relative group cursor-pointer"
                    >
                        <div className="bg-white/90 backdrop-blur-md rounded-3xl shadow-lg shadow-indigo-200/50 p-8 
                            flex flex-col items-center justify-center border border-gray-100 
                            transition-transform duration-300 transform hover:-translate-y-2 hover:shadow-2xl w-52 h-44"
                        >
                            <img
                                src={giftStatus[box] ? GiftOpen : GiftClose}
                                alt={labels[idx] || `Slot ${idx + 1}`}
                                className={`w-28 h-28 object-contain transition-all duration-300 ${giftStatus[box]
                                        ? "scale-105 opacity-95"
                                        : "group-hover:scale-110 group-hover:drop-shadow-[0_0_25px_rgba(99,102,241,0.6)]"
                                    }`}
                            />
                            <p className="mt-5 font-semibold text-indigo-700 text-base tracking-wide">
                                {labels[idx] || `Gift ${idx + 1}`}
                            </p>
                        </div>
                    </div>
                ))}
            </div>

            {/* Modal */}
            {showModal && selectedSlot && (
                <div className="fixed inset-0 flex items-center justify-center bg-black/80 backdrop-blur-sm z-50">
                    <div className="bg-white/95 rounded-3xl shadow-2xl p-10 max-w-5xl w-full text-center transform scale-95 animate-fadeIn relative">
                        {/* Header */}
                        <h2 className="text-2xl font-semibold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text mb-6">
                            🎁 {selectedSlot.replace("Box", "Box ")} Question
                        </h2>
                        {/* Question Text */}
                        <p className="text-2xl text-gray-800 font-medium mb-6 leading-relaxed">
                            {slotQuestions[selectedSlot]}
                        </p>
                        {/* Countdown Section */}
                        <div className="flex flex-col items-center gap-8">
                            <span className="px-5 py-2 text-lg rounded-xl bg-gray-100 text-gray-700 font-medium border border-gray-300">
                                ⏳ Closes in <span className="font-semibold text-gray-900">{timeLeft}s</span>
                            </span>
                            <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                                <div
                                    className="h-2 bg-gradient-to-r from-indigo-500 to-purple-600 transition-all duration-1000 ease-linear"
                                    style={{ width: `${(timeLeft / 45) * 100}%` }}
                                >
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Animations */}
            <style>
                {`
                    @keyframes fadeIn {
                        0% { opacity: 0; transform: scale(0.9); }
                        100% { opacity: 1; transform: scale(1); }
                    }
                    .animate-fadeIn {
                        animation: fadeIn 0.3s ease-out forwards;
                    }
                `}
            </style>
        </div>
    )
}

export default HomePage;