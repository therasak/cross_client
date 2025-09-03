import React, { useEffect, useState } from "react";
import axios from "axios";

function SettingsPage() {

    const apiUrl = "http://localhost:5000";
    const [giftStatus, setGiftStatus] = useState(null);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [localChanges, setLocalChanges] = useState({});

    useEffect(() => {

        const fetchGiftStatus = async () => {
            try {
                const response = await axios.get(`${apiUrl}/fetchGiftStatus`);
                if (response.data.giftStatus.length > 0) {
                    setGiftStatus(response.data.giftStatus[0]);
                    setLocalChanges(response.data.giftStatus[0]);
                }
            } catch (err) { console.error("Error fetching gift status:", err) } 
            finally { setLoading(false) }
        }
        fetchGiftStatus();
    }, [apiUrl]);

    const handleCheckboxChange = (boxKey) => { setLocalChanges((prev) => ({ ...prev, [boxKey]: !prev[boxKey] }))}

    const handleCheckAll = () => {
        const allOpen = {};
        Object.keys(localChanges).forEach((key) => (allOpen[key] = true));
        setLocalChanges(allOpen);
    }

    const handleUncheckAll = () => {
        const allClosed = {};
        Object.keys(localChanges).forEach((key) => (allClosed[key] = false));
        setLocalChanges(allClosed);
    }

    const handleSave = async () => {
        try {
            setSaving(true);
            await axios.put(`${apiUrl}/updateGiftStatusTotal`, localChanges);
            alert("Status updated successfully!");
        } catch (err) {
            console.error("Error saving changes:", err);
            alert("Failed to save changes");
        } finally { setSaving(false) }
    }

    if (loading) {
        return (
            <div className="flex items-center justify-center h-screen">
                <p className="text-lg font-medium text-indigo-600 animate-pulse">
                    Loading Settings...
                </p>
            </div>
        )
    }

    if (!giftStatus) {
        return (
            <div className="flex items-center justify-center h-screen">
                <p className="text-lg text-red-500">No settings data found.</p>
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 to-indigo-100 p-12">
            <div className="max-w-3xl mx-auto bg-white rounded-3xl shadow-lg p-10">
                <h1 className="text-3xl font-extrabold text-indigo-700 mb-8 text-center">
                    ⚙️ Box Settings
                </h1>
                {/* Buttons */}
                <div className="flex justify-center gap-4 mb-6">
                    <button
                        onClick={handleCheckAll}
                        className="px-5 py-2 rounded-lg bg-green-500 text-white font-semibold hover:bg-green-600 transition"
                    >
                        ✅ Open All
                    </button>
                    <button
                        onClick={handleUncheckAll}
                        className="px-5 py-2 rounded-lg bg-red-500 text-white font-semibold hover:bg-red-600 transition"
                    >
                        ❌ Close All
                    </button>
                </div>
                {/* Checkbox Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {Object.keys(localChanges)
                        .filter((key) => key.startsWith("Box"))
                        .map((box, idx) => (
                            <label
                                key={box}
                                className="flex items-center justify-between p-4 bg-gray-50 rounded-xl shadow-sm border hover:shadow-md transition"
                            >
                                <div className="flex items-center gap-3">
                                    <input
                                        type="checkbox"
                                        checked={localChanges[box]}
                                        onChange={() => handleCheckboxChange(box)}
                                        className="h-5 w-5 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500"
                                    />
                                    <span className="text-lg font-medium text-gray-700">
                                        {box}
                                    </span>
                                </div>
                                <span
                                    className={`px-3 py-1 rounded-lg text-sm font-semibold ${localChanges[box]
                                            ? "bg-green-100 text-green-700"
                                            : "bg-red-100 text-red-700"
                                        }`}
                                >
                                    {localChanges[box] ? "Open" : "Close"}
                                </span>
                            </label>
                        ))}
                </div>

                {/* Save Button */}
                <div className="mt-8 text-center">
                    <button
                        onClick={handleSave}
                        disabled={saving}
                        className="px-8 py-3 rounded-full bg-indigo-600 text-white font-semibold shadow-md hover:bg-indigo-700 transition disabled:opacity-50"
                    >
                        {saving ? "Saving..." : "💾 Save Changes"}
                    </button>
                </div>
            </div>
        </div>
    )
}

export default SettingsPage;