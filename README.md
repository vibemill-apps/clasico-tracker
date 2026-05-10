# ⚽ clasico-tracker

> Real-time El Clásico tracker built in a weekend — because every fan deserves live commentary without refreshing!

## 🚀 Overview

I built **clasico-tracker** during a caffeine-fueled hackathon weekend after I realized I needed a better way to follow the build-up, analysis, and live text commentary of a crucial Barcelona vs Real Madrid match. The app pulls live data and lets you track every moment of the game as it happens. This was my passion project to solve the real problem of missing key updates while multitasking.

## 📦 Installation

```bash
git clone https://github.com/your-username/clasico-tracker.git
cd clasico-tracker
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000) in your browser. That’s it!

## 🛠️ Tech Stack

- **Next.js** (App Router) – for SSR and fast page loads  
- **TypeScript** – type safety for a hackathon? You bet!  
- **Tailwind CSS** – because I don’t have time to write custom CSS  
- **SWR** – data fetching with auto-revalidation for live scores  
- **Socket.io client** – real-time commentary stream  
- **date-fns** – formatting kick-off times like a pro  

## 📊 Features

- ⚡ **Live text commentary** – updates every 10 seconds with key events  
- 🏟️ **Build-up & analysis** – pre-match stats, lineups, and expert quotes  
- 📈 **Live scoreboard** – real-time score with goal timestamps  
- 🔔 **Push notifications** (desktop) – never miss a goal while coding  
- 📱 **Fully responsive** – works on phone, tablet, or your second monitor  
- 🎯 **Match timeline** – scrollable log of every yellow card, sub, and VAR check  
- 🧠 **Smart highlights** – auto-detection of “crucial moments” (goals, red cards, penalties)

## 🔮 Future Work

- 🤖 AI-generated match summaries (because I’m too lazy to write them)  
- 🗣️ Voice commentary using TTS (imagine hearing “Golazo!” in your headphones)  
- 📊 Advanced stats: xG, pass maps, heatmaps (with D3.js)  
- 🏆 Multi-match support – track any La Liga game, not just El Clásico  
- 🧑‍🤝‍🧑 Social features – live chat with other fans (moderation? later)  
- 📅 Historical data – compare this Clásico to past ones  
- 🎮 Gamification – predict next goal, earn points (because why not)  
- 🌍 i18n – Spanish, Catalan, and English commentary  
- 📲 PWA – install it on your home screen like a real app  
- 🧹 Actually clean up the code I wrote at 3 AM (but let’s be real, that’s never happening)

## 🤝 Contributing

Pull requests are welcome – just keep the hackathon spirit alive and don’t break the live feed.

## 📝 License

MIT

## About the developer

I’m a passionate full-stack developer with a strong focus on building user-centric applications that demonstrate strong technical fundamentals and a keen eye for detail. My experience spans modern web frameworks, real-time data systems, and clean UI design. I enjoy solving challenging problems and turning ideas into functional products, always striving to deliver value and maintain high code quality. This project is a testament to my ability to rapidly prototype and ship a working solution under tight deadlines.