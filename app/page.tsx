"use client";

import { useEffect, useMemo, useState } from 'react';
import { Trophy, Bike, Activity, Timer, Plus, Flame, HeartPulse, Smartphone, Map, Bell, BarChart3, Watch, Cloud, Zap } from 'lucide-react';

// NEXT STEPS FOR REAL MOBILE APP DEPLOYMENT:
// 1. Create a Supabase or Firebase project
// 2. Add real authentication
// 3. Connect Strava OAuth API
// 4. Connect Garmin Health API
// 5. Deploy via Vercel
// 6. Install on iPhone/Android homescreen
// 7. Optional: Convert to native app with Expo / React Native

export default function EnduranceTracker() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const [loginForm, setLoginForm] = useState({
    email: '',
    password: ''
  });
  useEffect(() => {
    const savedUser = localStorage.getItem('endurance-user');

    if (savedUser) {
      setIsLoggedIn(true);
    }
  }, []);

  const login = () => {
    if (!loginForm.email || !loginForm.password) return;

    localStorage.setItem(
      'endurance-user',
      JSON.stringify({ email: loginForm.email })
    );

    setIsLoggedIn(true);
  };

  const logout = () => {
    localStorage.removeItem('endurance-user');
    setIsLoggedIn(false);
  };

  const [notificationsEnabled, setNotificationsEnabled] = useState(false);

  const [syncStatus, setSyncStatus] = useState({
    strava: false,
    garmin: false,
    cloud: true
  });

  const connectStrava = () => {
    setSyncStatus({ ...syncStatus, strava: true });
  };

  const connectGarmin = () => {
    setSyncStatus({ ...syncStatus, garmin: true });
  };

  const enableNotifications = () => {
    setNotificationsEnabled(true);
  };

  const [activities, setActivities] = useState([
    {
      type: 'Run',
      title: 'Interval Training',
      date: '2026-05-29',
      distance: 8,
      duration: 42,
      metric: '5:15 /km',
      heartRate: 168
    },
    {
      type: 'Bike',
      title: 'Zone 2 Ride',
      date: '2026-05-28',
      distance: 55,
      duration: 108,
      metric: '30.5 km/h',
      heartRate: 142
    },
    {
      type: 'Run',
      title: 'Long Run',
      date: '2026-05-25',
      distance: 16,
      duration: 88,
      metric: '5:30 /km',
      heartRate: 158
    }
  ]);

  const [form, setForm] = useState({
    type: 'Run',
    title: '',
    distance: '',
    duration: '',
    heartRate: ''
  });

  const stats = useMemo(() => {
    const totalDistance = activities.reduce((acc, item) => acc + item.distance, 0);
    const totalRuns = activities.filter((a) => a.type === 'Run').length;
    const totalBike = activities.filter((a) => a.type === 'Bike').length;
    const totalDuration = activities.reduce((acc, item) => acc + item.duration, 0);
    const avgHeartRate = Math.round(
      activities.reduce((acc, item) => acc + item.heartRate, 0) / activities.length
    );

    return [
      {
        label: 'Weekly Distance',
        value: `${totalDistance} km`,
        icon: Activity
      },
      {
        label: 'Runs',
        value: totalRuns,
        icon: Flame
      },
      {
        label: 'Bike Sessions',
        value: totalBike,
        icon: Bike
      },
      {
        label: 'Training Time',
        value: `${totalDuration} min`,
        icon: Timer
      },
      {
        label: 'Ø Heart Rate',
        value: `${avgHeartRate} bpm`,
        icon: HeartPulse
      },
      {
        label: 'Cloud Sync',
        value: syncStatus.cloud ? 'Online' : 'Offline',
        icon: Cloud
      }
    ];
  }, [activities, syncStatus]);

  const addActivity = () => {
    if (!form.title || !form.distance || !form.duration || !form.heartRate) return;

    const metric = form.type === 'Run'
      ? `${(Number(form.duration) / Number(form.distance)).toFixed(2)} min/km`
      : `${(Number(form.distance) / (Number(form.duration) / 60)).toFixed(1)} km/h`;

    const newActivity = {
      type: form.type,
      title: form.title,
      date: new Date().toISOString().split('T')[0],
      distance: Number(form.distance),
      duration: Number(form.duration),
      metric,
      heartRate: Number(form.heartRate)
    };

    setActivities([newActivity, ...activities]);

    setForm({
      type: 'Run',
      title: '',
      distance: '',
      duration: '',
      heartRate: ''
    });
  };

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center p-6">
        <div className="w-full max-w-md bg-zinc-900 border border-zinc-800 rounded-[2rem] p-8 shadow-2xl">
          <div className="flex items-center gap-4 mb-8">
            <div className="bg-orange-500 p-4 rounded-3xl shadow-2xl shadow-orange-500/20">
              <Trophy className="w-8 h-8" />
            </div>

            <div>
              <h1 className="text-3xl font-black">Endurance Tracker</h1>
              <p className="text-orange-400 font-semibold mt-1">
                Elite Athlete Login
              </p>
            </div>
          </div>

          <div className="space-y-5">
            <input
              type="email"
              placeholder="E-Mail"
              value={loginForm.email}
              onChange={(e) =>
                setLoginForm({ ...loginForm, email: e.target.value })
              }
              className="w-full bg-black border border-zinc-700 rounded-2xl p-4"
            />

            <input
              type="password"
              placeholder="Passwort"
              value={loginForm.password}
              onChange={(e) =>
                setLoginForm({ ...loginForm, password: e.target.value })
              }
              className="w-full bg-black border border-zinc-700 rounded-2xl p-4"
            />

            <button
              onClick={login}
              className="w-full bg-orange-500 rounded-2xl py-4 font-black text-lg hover:scale-[1.02] transition-transform shadow-2xl shadow-orange-500/20"
            >
              Login
            </button>
          </div>

          <div className="mt-8 bg-black border border-zinc-800 rounded-2xl p-4">
            <p className="text-zinc-400 text-sm leading-relaxed">
              Vorbereitung für echte Authentifizierung via Firebase / Supabase,
              inklusive Strava & Garmin API Sync.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white p-6">
      <div className="max-w-7xl mx-auto space-y-8">
        <div className="flex flex-col xl:flex-row xl:items-center xl:justify-between gap-6">
          <div>
            <div className="flex items-center gap-4">
              <div className="bg-orange-500 p-4 rounded-3xl shadow-2xl shadow-orange-500/20">
                <Trophy className="w-10 h-10" />
              </div>

              <div>
                <h1 className="text-5xl font-black tracking-tight">
                  Endurance Tracker Pro
                </h1>

                <p className="text-orange-400 mt-2 font-semibold">
                  Road To Ironman • Hyrox • Elite Performance
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={addActivity}
              className="bg-orange-500 px-6 py-4 rounded-2xl font-bold flex items-center gap-3 hover:scale-105 transition-transform shadow-2xl shadow-orange-500/20"
            >
              <Plus className="w-5 h-5" />
              Einheit speichern
            </button>

            <button
              onClick={logout}
              className="bg-zinc-900 border border-zinc-700 px-5 py-4 rounded-2xl font-semibold"
            >
              Logout
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-6 gap-5">
          {stats.map((stat) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.label}
                className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6 shadow-2xl"
              >
                <p className="text-zinc-500 uppercase tracking-widest text-sm">
                  {stat.label}
                </p>

                <div className="flex items-center justify-between mt-4">
                  <h2 className="text-4xl font-black">{stat.value}</h2>
                  <Icon className="w-8 h-8 text-orange-400" />
                </div>
              </div>
            );
          })}
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 items-start">
          <div className="xl:col-span-2 bg-zinc-900 border border-zinc-800 rounded-3xl p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-3xl font-black">Letzte Aktivitäten</h2>

              <div className="flex gap-2">
                <button className="bg-zinc-800 px-4 py-2 rounded-xl text-sm">
                  Alle
                </button>
                <button className="bg-zinc-950 border border-zinc-700 px-4 py-2 rounded-xl text-sm">
                  Run
                </button>
                <button className="bg-zinc-950 border border-zinc-700 px-4 py-2 rounded-xl text-sm">
                  Bike
                </button>
              </div>
            </div>

            <div className="space-y-4">
              {activities.map((activity, index) => (
                <div
                  key={index}
                  className="bg-black border border-zinc-800 rounded-2xl p-5 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5"
                >
                  <div>
                    <div className="flex items-center gap-3 mb-3">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-bold tracking-wide ${
                          activity.type === 'Run'
                            ? 'bg-orange-500/20 text-orange-300'
                            : 'bg-cyan-500/20 text-cyan-300'
                        }`}
                      >
                        {activity.type}
                      </span>

                      <p className="text-zinc-500 text-sm">{activity.date}</p>
                    </div>

                    <h3 className="text-2xl font-bold">{activity.title}</h3>
                  </div>

                  <div className="grid grid-cols-4 gap-8 text-center">
                    <div>
                      <p className="text-zinc-500 text-xs uppercase">Distanz</p>
                      <p className="text-xl font-bold">{activity.distance} km</p>
                    </div>

                    <div>
                      <p className="text-zinc-500 text-xs uppercase">Zeit</p>
                      <p className="text-xl font-bold">{activity.duration} min</p>
                    </div>

                    <div>
                      <p className="text-zinc-500 text-xs uppercase">
                        {activity.type === 'Run' ? 'Pace' : 'Speed'}
                      </p>
                      <p className="text-xl font-bold">{activity.metric}</p>
                    </div>

                    <div>
                      <p className="text-zinc-500 text-xs uppercase">HR AVG</p>
                      <p className="text-xl font-bold text-red-400">
                        {activity.heartRate} bpm
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-6 sticky top-6">
            <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6">
              <div className="flex items-center gap-3 mb-5">
                <Zap className="w-6 h-6 text-yellow-400" />
                <h2 className="text-2xl font-black">Pro Features</h2>
              </div>

              <div className="space-y-4">
                <div className="bg-black border border-zinc-800 rounded-2xl p-4 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Bell className="text-orange-400" />
                    <div>
                      <p className="font-bold">Push Notifications</p>
                      <p className="text-zinc-500 text-sm">
                        Trainings-Reminder aktivieren
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={enableNotifications}
                    className="bg-orange-500 px-4 py-2 rounded-xl font-semibold"
                  >
                    {notificationsEnabled ? 'Aktiv' : 'Aktivieren'}
                  </button>
                </div>

                <div className="bg-black border border-zinc-800 rounded-2xl p-4 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Map className="text-cyan-400" />
                    <div>
                      <p className="font-bold">GPS Tracking</p>
                      <p className="text-zinc-500 text-sm">
                        Live Pace & Kartenansicht vorbereitet
                      </p>
                    </div>
                  </div>

                  <span className="bg-cyan-500 text-black px-4 py-2 rounded-xl font-bold">
                    READY
                  </span>
                </div>

                <div className="bg-black border border-zinc-800 rounded-2xl p-4 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <BarChart3 className="text-green-400" />
                    <div>
                      <p className="font-bold">Performance Analytics</p>
                      <p className="text-zinc-500 text-sm">
                        VO2max & Belastungsanalyse vorbereitet
                      </p>
                    </div>
                  </div>

                  <span className="bg-green-500 text-black px-4 py-2 rounded-xl font-bold">
                    PRO
                  </span>
                </div>
              </div>
            </div>
            <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6">
              <div className="flex items-center gap-3 mb-4">
                <Smartphone className="w-6 h-6 text-orange-400" />
                <h2 className="text-2xl font-black">Sync Integrationen</h2>
              </div>

              <div className="space-y-4">
                <div className="bg-black border border-zinc-800 rounded-2xl p-4 flex items-center justify-between">
                  <div>
                    <p className="font-bold text-lg">Strava Sync</p>
                    <p className="text-zinc-500 text-sm">
                      Automatischer Import deiner Läufe & Rides
                    </p>
                  </div>

                  <button
                    onClick={connectStrava}
                    className="bg-orange-500 px-4 py-2 rounded-xl font-semibold"
                  >
                    {syncStatus.strava ? 'Verbunden' : 'Verbinden'}
                  </button>
                </div>

                <div className="bg-black border border-zinc-800 rounded-2xl p-4 flex items-center justify-between">
                  <div>
                    <p className="font-bold text-lg">Garmin Connect</p>
                    <p className="text-zinc-500 text-sm">
                      Herzfrequenz, GPS & Trainingsdaten syncen
                    </p>
                  </div>

                  <button
                    onClick={connectGarmin}
                    className="bg-cyan-500 px-4 py-2 rounded-xl font-semibold text-black"
                  >
                    Verbinden
                  </button>
                </div>
              </div>
            </div>
            <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6">
              <h2 className="text-2xl font-black mb-5">Neue Einheit</h2>

              <div className="space-y-4">
                <select
                  value={form.type}
                  onChange={(e) => setForm({ ...form, type: e.target.value })}
                  className="w-full bg-black border border-zinc-700 rounded-2xl p-4"
                >
                  <option>Run</option>
                  <option>Bike</option>
                </select>

                <input
                  placeholder="Trainingstitel"
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  className="w-full bg-black border border-zinc-700 rounded-2xl p-4"
                />

                <input
                  type="number"
                  placeholder="Distanz in km"
                  value={form.distance}
                  onChange={(e) => setForm({ ...form, distance: e.target.value })}
                  className="w-full bg-black border border-zinc-700 rounded-2xl p-4"
                />

                <input
                  type="number"
                  placeholder="Zeit in Minuten"
                  value={form.duration}
                  onChange={(e) => setForm({ ...form, duration: e.target.value })}
                  className="w-full bg-black border border-zinc-700 rounded-2xl p-4"
                />

                <input
                  type="number"
                  placeholder="Durchschnittliche Herzfrequenz"
                  value={form.heartRate}
                  onChange={(e) => setForm({ ...form, heartRate: e.target.value })}
                  className="w-full bg-black border border-zinc-700 rounded-2xl p-4"
                />
              </div>
            </div>

            <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6">
              <div className="flex items-center gap-3 mb-5">
                <Watch className="w-6 h-6 text-red-400" />
                <h2 className="text-2xl font-black">Wearables</h2>
              </div>

              <div className="space-y-4">
                <div className="bg-black rounded-2xl border border-zinc-800 p-4">
                  <p className="font-bold text-lg">Apple Watch</p>
                  <p className="text-zinc-500 text-sm mt-1">
                    Herzfrequenz, Schritte & GPS Integration vorbereitet
                  </p>
                </div>

                <div className="bg-black rounded-2xl border border-zinc-800 p-4">
                  <p className="font-bold text-lg">Garmin Forerunner / Fenix</p>
                  <p className="text-zinc-500 text-sm mt-1">
                    Vollständiger Sync für Ironman Training vorgesehen
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-orange-500 to-red-600 rounded-3xl p-6 shadow-2xl">
              <p className="uppercase text-sm tracking-[0.3em] opacity-80">
                Road To
              </p>

              <h2 className="text-5xl font-black mt-2">IRONMAN</h2>

              <p className="mt-5 text-white/80 leading-relaxed text-lg">
                Jeder Kilometer zählt. Konstanz schlägt Motivation.
              </p>

              <div className="mt-6 space-y-4">
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span>Laufen</span>
                    <span>76%</span>
                  </div>

                  <div className="w-full bg-white/20 rounded-full h-3 overflow-hidden">
                    <div className="bg-white h-3 w-[76%] rounded-full"></div>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span>Bike</span>
                    <span>68%</span>
                  </div>

                  <div className="w-full bg-white/20 rounded-full h-3 overflow-hidden">
                    <div className="bg-white h-3 w-[68%] rounded-full"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
