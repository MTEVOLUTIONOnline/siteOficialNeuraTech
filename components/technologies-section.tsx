"use client"

import { useState } from "react"

const technologiesData = {
  "Front-end": {
    technologies: [
      {
        name: "React",
        description:
          "React, Next.js, React Router, Redux, Redux Toolkit, MobX, Zustand, Redux Thunk, Redux-Saga, RTK Query, React-Query, TRPC, SWR, Apollo GraphQL, etc.",
      },
      {
        name: "JavaScript",
        description:
          "React, Vue, Svelte, Material, Ant Design, Bootstrap, Apollo GraphQL, Protractor, Cypress, Karma, Jasmine, Jest, Mocha, etc.",
      },
      {
        name: "TypeScript",
        description:
          "React, Vue, Svelte, Material, Ant Design, Bootstrap, Apollo GraphQL, Protractor, Cypress, Karma, Jasmine, Jest, Mocha, etc.",
      },
    ],
    icons: [
      { name: "React", icon: "https://innowise.com/wp-content/uploads/2025/02/CSS.svg" },
      { name: "Next.js", icon: "https://innowise.com/wp-content/uploads/2025/02/React.svg" },
      { name: "JavaScript", icon: "https://innowise.com/wp-content/uploads/2025/02/JavaScript.svg" },
      { name: "TypeScript", icon: "https://innowise.com/wp-content/uploads/2025/02/TypeScript-1.svg" },
      { name: "JavaScript", icon: "https://innowise.com/wp-content/uploads/2025/02/Redux.svg" },   { name: "React", icon: "https://innowise.com/wp-content/uploads/2025/02/CSS.svg" },
      { name: "Next.js", icon: "https://innowise.com/wp-content/uploads/2025/02/React.svg" },
      { name: "JavaScript", icon: "https://innowise.com/wp-content/uploads/2025/02/JavaScript.svg" },
      { name: "TypeScript", icon: "https://innowise.com/wp-content/uploads/2025/02/TypeScript-1.svg" },
      { name: "JavaScript", icon: "https://innowise.com/wp-content/uploads/2025/02/Redux.svg" },   { name: "React", icon: "https://innowise.com/wp-content/uploads/2025/02/CSS.svg" },
      { name: "Next.js", icon: "https://innowise.com/wp-content/uploads/2025/02/React.svg" },
      { name: "JavaScript", icon: "https://innowise.com/wp-content/uploads/2025/02/JavaScript.svg" },
      { name: "TypeScript", icon: "https://innowise.com/wp-content/uploads/2025/02/TypeScript-1.svg" },
      { name: "JavaScript", icon: "https://innowise.com/wp-content/uploads/2025/02/Redux.svg" },
      { name: "JavaScript", icon: "https://innowise.com/wp-content/uploads/2025/02/React-Native.svg" },
      { name: "JavaScript", icon: "https://innowise.com/wp-content/uploads/2025/02/Redux.svg" },
      { name: "JavaScript", icon: "https://innowise.com/wp-content/uploads/2025/02/Redux.svg" },
    ],
  },
  "Back-end": {
    technologies: [
      {
        name: "Node.js",
        description: "Nest JS, Ext JS, ExpressJS, Meteor JS, Koa, Electron, AWS, etc.",
      },
      {
        name: "Python",
        description: "Django, Django Rest Framework, Flask, FastAPI, Asyncio, etc.",
      }
    ],
    icons: [
      { name: "Node.js", icon: "https://innowise.com/wp-content/uploads/2025/02/Node.js.svg" },
      { name: "Python", icon: "https://innowise.com/wp-content/uploads/2025/02/Python.svg" },
    ],
  },
  Mobile: {
    technologies: [
      {
        name: "iOS",
        description:
          "Swift, Objective-C, VIPER, Clean Swift, MVP, MVVM, MVC, The Composable Architecture, SwiftUI, UIKit, SnapKit, XIB, SwiftInject, GCD, Combine, etc.",
      },
      {
        name: "Android",
        description:
          "Kotlin, Java MVP, MVVM, MVI, Clean Architecture, arquitetura multi-módulos, KMP; Android SDK, Android Studio, Android NDK, kit de ferramentas Jetpack, etc.",
      },
      {
        name: "Flutter",
        description:
          "Dart; Clean Architecture, BLoC, MVVM, Redux; Flutter SDK, Flutter Web, Flutter Plugins, Provider, Flutter Async, Streams, RxDart, GetIt, Dio, etc.",
      },
      {
        name: "React Native",
        description:
          "React, React-Native, React-Navigation, React Native Navigation, Expo, EAS, Native Base, React Native Camera, Redux, Redux Toolkit, MobX, Zustand, etc.",
      },

    ],
    icons: [
      { name: "iOS", icon: "📱" },
      { name: "Android", icon: "🤖" },
      { name: "Flutter", icon: "💙" },
      { name: "React Native", icon: "⚛️" },
      { name: "Xamarin", icon: "📱" },
      { name: ".NET MAUI", icon: ".NET" },
      { name: "Kotlin", icon: "K" },
      { name: "Swift", icon: "🦉" },
      { name: "Unity", icon: "🎯" },
    ],
  },
  "Banco de Dados": {
    technologies: [
      {
        name: "MySQL",
        description: "Banco de dados relacional, utilizado para armazenar e gerenciar dados estruturados.",
      },
      {
        name: "MongoDB",
        description: "Banco de dados NoSQL, ideal para dados não estruturados e escalabilidade horizontal.",
      }, {
        name: "PostgreSQL",
        description: "Banco de dados relacional avançado, seguro e escalável, ideal para aplicações complexas e análise de dados.",
      },
      {
        name: "AWS",
        description: "Serviços de nuvem para armazenamento, banco de dados e computação.",
      },
    ],
    icons: [
      { name: "MySQL", icon: "🗄️" },
      { name: "MongoDB", icon: "🍃" },
      { name: "AWS", icon: "☁️" },
    ],
  },
}

export default function TechnologiesSection() {
  const [activeTab, setActiveTab] = useState("Front-end")
  const tabs = Object.keys(technologiesData)

  return (
    <section className="py-16 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 md:mb-0">Tecnologias</h2>
          <a href="/tecnologias" className="text-gray-600 hover:text-gray-900 underline text-lg font-medium">
            Todas as tecnologias
          </a>
        </div>

        {/* Tabs */}
        <div className="border-b border-gray-200 mb-12">
          <div className="flex flex-wrap gap-8 overflow-x-auto">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`pb-4 px-1 text-lg font-medium whitespace-nowrap transition-colors ${activeTab === tab ? "text-red-600 border-b-2 border-red-600" : "text-gray-500 hover:text-gray-700"
                  }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Technologies List */}
          <div className="space-y-8">
            {technologiesData[activeTab as keyof typeof technologiesData].technologies.map((tech, index) => (
              <div key={index} className="border-b border-gray-100 pb-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{tech.name}</h3>
                <p className="text-gray-600 leading-relaxed">{tech.description}</p>
              </div>
            ))}
          </div>

          {/* Technology Icons Grid */}
          <div className="grid grid-cols-6 gap-4">
            {technologiesData[activeTab as keyof typeof technologiesData].icons.map((icon, index) => (
              <div
                key={index}
                className="aspect-square bg-gray-50 rounded-lg flex items-center justify-center hover:bg-gray-100 transition-colors group"
              >
                <div className="text-2xl text-gray-600 group-hover:text-gray-800 transition-colors">
                  <img src={icon.icon} alt="" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
