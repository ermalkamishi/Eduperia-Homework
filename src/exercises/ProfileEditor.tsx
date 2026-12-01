import { useState } from "react";


const initialProfile = {
    name: "",
    city: "",
    age: 18,
    isStudent: true,
};

const inputClass =
    "w-full rounded-lg border border-gray-300 bg-white p-3 text-gray-800 focus:border-indigo-500 focus:outline-none";

function ProfileEditor() {
    const [profile, setProfile] = useState(initialProfile);

    return (
        <div className="flex flex-wrap items-start justify-center gap-6">
            {/* Form */}
            <div className="w-80 rounded-xl bg-gray-50 p-6 text-left shadow-md">
                <h1 className="mb-4 text-center text-2xl font-bold text-gray-800">Profile Editor</h1>

                <div className="mb-4">
                    <label className="mb-2 block font-medium text-gray-700" htmlFor="name">Name</label>
                    <input
                        type="text"
                        id="name"
                        value={profile.name}
                        onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                        className={inputClass}
                    />
                </div>

                <div className="mb-4">
                    <label className="mb-2 block font-medium text-gray-700" htmlFor="city">City</label>
                    <input
                        type="text"
                        id="city"
                        value={profile.city}
                        onChange={(e) => setProfile({ ...profile, city: e.target.value })}
                        className={inputClass}
                    />
                </div>

                <div className="mb-4">
                    <label className="mb-2 block font-medium text-gray-700" htmlFor="age">Age</label>
                    <input
                        type="number"
                        id="age"
                        value={profile.age}
                        onChange={(e) => setProfile({ ...profile, age: Number(e.target.value) })}
                        className={inputClass}
                    />
                </div>

                <div className="mb-6 flex items-center gap-2">
                    <input
                        type="checkbox"
                        id="isStudent"
                        checked={profile.isStudent}
                        onChange={(e) => setProfile({ ...profile, isStudent: e.target.checked })}
                        className="h-4 w-4 accent-indigo-600"
                    />
                    <label className="font-medium text-gray-700" htmlFor="isStudent">I am a student</label>
                </div>

                <div className="flex gap-2">
                    <button
                        type="button"
                        className="flex-1 rounded-lg bg-indigo-600 py-2 font-medium text-white hover:bg-indigo-700"
                        onClick={() => setProfile({ ...profile, age: profile.age + 1 })}
                    >
                        Birthday 
                    </button>
                    <button
                        type="button"
                        className="flex-1 rounded-lg border border-gray-300 bg-white py-2 font-medium text-gray-700 hover:bg-gray-100"
                        onClick={() => setProfile(initialProfile)}
                    >
                        Clear
                    </button>
                </div>
            </div>

            {/* Live profile card */}
            <div className="w-64 rounded-xl border border-indigo-200 bg-white p-6 text-left shadow-md">
                <h2 className="mb-4 text-center text-xl font-bold text-indigo-700">Profile Card</h2>
                <p className="mb-2 text-gray-800">
                    <span className="font-semibold">Name:</span> {profile.name === "" ? "Anonymous" : profile.name}
                </p>
                <p className="mb-2 text-gray-800">
                    <span className="font-semibold">City:</span> {profile.city}
                </p>
                <p className="mb-2 text-gray-800">
                    <span className="font-semibold">Age:</span> {profile.age}
                </p>
                <p className="text-gray-800">
                    {profile.isStudent ? "Student" : "Not a student"}
                </p>
            </div>
        </div>
    );
}

export default ProfileEditor;
