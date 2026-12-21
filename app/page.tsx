"use client";

import { useState } from "react";
import {
  Home, User, Bot, MessageCircle, Mail,
  Users, Trophy, Settings, Menu, X, Sword
} from "lucide-react";

const items = [
  { name: "خانه", icon: Home },
  { name: "پروفایل من", icon: User },
  { name: "AI Coach", icon: Bot },
  { name: "چت عمومی", icon: MessageCircle },
  { name: "پیام‌های خصوصی", icon: Mail },
  { name: "دوستان", icon: Users },
  { name: "لیدربورد", icon: Trophy },
  { name: "تنظیمات", icon: Settings },
];

export default function HomePage() {
  const [active, setActive] = useState("خانه");
  const [open, setOpen] = useState(false);

  return (
    &lt;main className="min-h-screen bg-[#070914] text-white">
      &lt;aside className={`fixed inset-y-0 right-0 z-50 w-72 border-l border-blue-500/20 bg-[#0c1020] p-6 transition-transform ${open ? "translate-x-0" : "translate-x-full"} md:translate-x-0`}>
        &lt;div className="mb-10 flex items-center gap-3">
          &lt;div className="rounded-xl bg-blue-500/20 p-3 text-blue-400">
            &lt;Sword size={28} />
          &lt;/div>
          &lt;div>
            &lt;h1 className="text-2xl font-black tracking-widest">mdPVP&lt;/h1>
            &lt;p className="text-xs text-blue-400">MINECRAFT COMMUNITY&lt;/p>
          &lt;/div>
        &lt;/div>

        &lt;nav className="space-y-2">
          {items.map(({ name, icon: Icon }) => (
            &lt;button key={name} onClick={() => { setActive(name); setOpen(false); }}
              className={`flex w-full items-center gap-4 rounded-xl px-4 py-3 text-right transition-all hover:bg-blue-500/10 hover:text-blue-300 ${active === name ? "bg-blue-500/15 text-blue-400 shadow-[0_0_20px_#2563eb22]" : "text-slate-400"}`}>
              &lt;Icon size={20} />
              &lt;span className="font-semibold">{name}&lt;/span>
            &lt;/button>
          ))}
        &lt;/nav>
        &lt;div className="absolute bottom-6 right-6 left-6 rounded-xl border border-blue-500/20 bg-blue-500/5 p-4">
          &lt;p className="font-bold text-blue-300">⚡ mdPVP Arena&lt;/p>
          &lt;p className="mt-1 text-xs text-slate-500">Your PvP journey starts here</p>
        &lt;/div>
      &lt;/aside>

      &lt;div className="min-h-screen md:pr-72">
        &lt;header className="flex items-center justify-between border-b border-white/10 px-6 py-5">
          &lt;button onClick={() => setOpen(!open)} className="rounded-lg bg-white/5 p-2 md:hidden">
            {open ? &lt;X /> : &lt;Menu />}
          &lt;/button>
          &lt;span className="text-sm text-slate-400">Minecraft Java Edition / PvP&lt;/span>
          &lt;span className="rounded-full border border-green-500/30 bg-green-500/10 px-3 py-1 text-xs text-green-400">● SYSTEM ONLINE&lt;/span>
        &lt;/header>

        &lt;section className="p-8 md:p-12">
          &lt;p className="mb-3 text-sm font-bold tracking-[0.3em] text-blue-400">WELCOME TO THE ARENA&lt;/p>
          &lt;h2 className="text-4xl font-black md:text-6xl">آماده‌ای برای &lt;span className="text-blue-400">نبرد؟&lt;/span>&lt;/h2>
          &lt;p className="mt-5 max-w-xl text-slate-400">به جامعه بازیکنان Minecraft PvP خوش آمدی. تمرین کن، پیشرفت کن و به رتبه‌های برتر برس.</p>

          &lt;div className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {items.slice(1, 5).map(({ name, icon: Icon }) => (
              &lt;button key={name} onClick={() => setActive(name)}
                className="group rounded-2xl border border-white/10 bg-[#101629] p-6 text-right transition hover:-translate-y-1 hover:border-blue-400/50 hover:shadow-[0_0_30px_#2563eb22]">
                &lt;Icon className="mb-5 text-blue-400 transition group-hover:scale-110" size={28} />
                &lt;h3 className="font-bold">{name}&lt;/h3>
                &lt;p className="mt-2 text-xs text-slate-500">ورود به بخش {name}&lt;/p>
              &lt;/button>
            ))}
          &lt;/div>

          &lt;div className="mt-10 rounded-2xl border border-blue-500/20 bg-gradient-to-l from-blue-950/50 to-[#101629] p-8">
            &lt;p className="text-sm text-blue-300">CURRENT SECTION&lt;/p>
            &lt;h3 className="mt-2 text-3xl font-black">{active}&lt;/h3>
            &lt;p className="mt-3 text-sm text-slate-400">این بخش انتخاب شده است. امکانات آن را در مراحل بعد اضافه می‌کنیم.</p>
          &lt;/div>
        &lt;/section>
      &lt;/div>
    &lt;/main>
  );
}
