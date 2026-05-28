<template>
  <div class="flex min-h-screen bg-[#020617] text-slate-200 font-sans p-6">
    <div class="flex w-full max-w-6xl mx-auto bg-[#0f172a] rounded-[3rem] overflow-hidden shadow-2xl border border-slate-800">
      
      <aside class="w-1/3 p-10 bg-[#1e293b]/30 backdrop-blur-md flex flex-col justify-between">
        <div>
          <div class="relative mb-12">
            <span class="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-500">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
            </span>
            <input type="text" placeholder="Search for places..." class="w-full bg-transparent border-none pl-10 focus:ring-0 text-lg placeholder-slate-500" />
          </div>

          <div class="relative flex justify-center py-10">
            <div class="w-32 h-32 bg-linear-to-br from-yellow-400 to-orange-500 rounded-full shadow-[0_0_50px_rgba(251,191,36,0.3)]"></div>
            <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex space-x-2">
              <div v-for="i in 4" :key="i" class="w-2 h-12 bg-indigo-500/80 rounded-full blur-[1px]"></div>
            </div>
          </div>

          <div class="mt-8">
            <h1 class="text-8xl font-light tracking-tighter">12<span class="text-4xl align-top">°C</span></h1>
            <p class="text-xl mt-4 text-slate-400">Monday, <span class="text-slate-200">16:00</span></p>
          </div>
        </div>

        <div class="space-y-4 border-t border-slate-800 pt-8">
          <div class="flex items-center gap-3">
            <div class="w-6 h-6 rounded-full border-2 border-slate-600"></div>
            <span>Mostly Cloudy</span>
          </div>
          <div class="flex items-center gap-3">
            <div class="flex gap-1">
               <div v-for="i in 3" :key="i" class="w-1 h-4 bg-indigo-400"></div>
            </div>
            <span>Rain - 30%</span>
          </div>
          
          <div class="relative h-24 mt-6 rounded-2xl overflow-hidden group">
            <img src="https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?auto=format&fit=crop&w=400" class="object-cover w-full h-full opacity-60 group-hover:scale-110 transition-transform duration-500" />
            <div class="absolute inset-0 flex items-center justify-center bg-indigo-900/40">
              <span class="font-semibold">New York, NY, USA</span>
            </div>
          </div>
        </div>
      </aside>

      <main class="flex-1 p-10 bg-transparent">
        <header class="flex justify-between items-center mb-10">
          <nav class="flex gap-6 text-lg font-medium">
            <button class="text-slate-400 hover:text-white transition">Today</button>
            <button class="text-white border-b-2 border-indigo-500 pb-1">Week</button>
          </nav>
          
          <div class="flex items-center gap-4">
            <div class="flex bg-slate-800 rounded-full p-1">
              <button class="w-8 h-8 rounded-full bg-slate-200 text-slate-900 font-bold text-xs">°C</button>
              <button class="w-8 h-8 rounded-full text-slate-400 font-bold text-xs">°F</button>
            </div>
            <img src="https://i.pravatar.cc/100" class="w-10 h-10 rounded-xl border-2 border-indigo-500/50" />
          </div>
        </header>

        <div class="grid grid-cols-7 gap-4 mb-12">
          <div v-for="day in week" :key="day.name" class="bg-slate-800/40 p-4 rounded-2xl text-center border border-slate-700/50 hover:bg-slate-800 transition cursor-default">
            <span class="text-slate-400 text-sm">{{ day.name }}</span>
            <div class="my-3 flex justify-center">
               <div class="w-8 h-8 rounded-full bg-yellow-500/20 flex items-center justify-center">
                 <div class="w-4 h-4 rounded-full bg-yellow-500 shadow-[0_0_10px_rgba(234,179,8,0.5)]"></div>
               </div>
            </div>
            <div class="text-sm font-semibold">
              {{ day.high }}° <span class="text-slate-500 font-normal">{{ day.low }}°</span>
            </div>
          </div>
        </div>

        <h2 class="text-xl font-semibold mb-6">Today's Highlights</h2>
        <div class="grid grid-cols-3 gap-6">
          <div class="bg-slate-800/40 p-6 rounded-4xl border border-slate-700/50">
            <p class="text-slate-400 text-sm mb-4">UV Index</p>
            <div class="relative flex justify-center items-end h-24">
               <div class="w-32 h-16 border-12 border-slate-700 rounded-t-full relative">
                 <div class="absolute inset-0 border-12px border-indigo-500 rounded-t-full" style="clip-path: inset(0 40% 0 0)"></div>
                 <span class="absolute bottom-15 left-1/2 -translate-x-1/2 text-4xl font-bold">5</span>
               </div>
            </div>
          </div>

          <div class="bg-slate-800/40 p-6 rounded-4xl border border-slate-700/50">
            <p class="text-slate-400 text-sm mb-2">Wind Status</p>
            <div class="text-5xl font-bold my-4">7.70 <span class="text-xl font-normal">km/h</span></div>
            <div class="flex items-center gap-2 mt-4">
              <div class="p-2 rounded-full border border-indigo-500/50 text-indigo-400">
                <svg class="w-4 h-4 rotate-45" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
              </div>
              <span class="text-sm">WSW</span>
            </div>
          </div>

          <div class="bg-slate-800/40 p-6 rounded-4xl border border-slate-700/50 flex flex-col justify-between">
            <p class="text-slate-400 text-sm">Sunrise & Sunset</p>
            <div class="space-y-4">
              <div class="flex items-center gap-4">
                <div class="w-10 h-10 rounded-full bg-yellow-500/20 flex items-center justify-center text-yellow-500">↑</div>
                <div>
                  <p class="font-bold">6:35 AM</p>
                  <p class="text-xs text-slate-500">- 1m 46s</p>
                </div>
              </div>
              <div class="flex items-center gap-4">
                <div class="w-10 h-10 rounded-full bg-yellow-500/20 flex items-center justify-center text-yellow-500">↓</div>
                <div>
                  <p class="font-bold">5:42 PM</p>
                  <p class="text-xs text-slate-500">+ 2m 22s</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  </div>
</template>

<script setup>
const week = [
  { name: 'Sun', high: 15, low: -3 },
  { name: 'Mon', high: 12, low: 7 },
  { name: 'Tue', high: 9, low: 7 },
  { name: 'Wed', high: 8, low: -1 },
  { name: 'Thu', high: 5, low: -2 },
  { name: 'Fri', high: 4, low: -4 },
  { name: 'Sat', high: 3, low: -3 },
];
</script>