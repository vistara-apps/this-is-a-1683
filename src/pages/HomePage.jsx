import React from 'react'
import { Link } from 'react-router-dom'
import { Sparkles, Target, Users, Crown, ArrowRight, Play } from 'lucide-react'

const HomePage = () => {
  const features = [
    {
      icon: <Sparkles className="w-6 h-6" />,
      title: 'AI-Powered Recipes',
      description: 'Get personalized juice and smoothie recipes tailored to your wellness goals.',
    },
    {
      icon: <Target className="w-6 h-6" />,
      title: 'Goal-Based Nutrition',
      description: 'Whether it\'s energy, immunity, or recovery - we\'ve got the perfect blend.',
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: 'Community Sharing',
      description: 'Discover and share recipes with our vibrant wellness community.',
    },
    {
      icon: <Crown className="w-6 h-6" />,
      title: 'Premium Planning',
      description: 'Get weekly meal plans and exclusive recipes with our premium features.',
    },
  ]

  return (
    <div className="py-8 sm:py-12 lg:py-16">
      {/* Hero Section */}
      <div className="text-center mb-16">
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-text-primary mb-6 leading-tight">
          Your Personal
          <span className="block bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Wellness Companion
          </span>
        </h1>
        <p className="text-lg sm:text-xl text-text-secondary mb-8 max-w-3xl mx-auto leading-relaxed">
          Discover AI-powered juice and smoothie recipes perfectly tailored to your wellness goals, 
          dietary preferences, and lifestyle needs.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Link
            to="/generate"
            className="btn-primary text-lg px-8 py-4 flex items-center space-x-2 group"
          >
            <span>Start Creating</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
          <button className="btn-secondary text-lg px-8 py-4 flex items-center space-x-2">
            <Play className="w-5 h-5" />
            <span>Watch Demo</span>
          </button>
        </div>
      </div>

      {/* Features Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 mb-16">
        {features.map((feature, index) => (
          <div
            key={index}
            className="card text-center hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
          >
            <div className="w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center text-white mx-auto mb-4">
              {feature.icon}
            </div>
            <h3 className="text-lg font-semibold text-text-primary mb-2">
              {feature.title}
            </h3>
            <p className="text-text-secondary leading-relaxed">
              {feature.description}
            </p>
          </div>
        ))}
      </div>

      {/* Recipe Preview Section */}
      <div className="card mb-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          <div>
            <h2 className="text-3xl font-bold text-text-primary mb-4">
              Recipes That Match Your Goals
            </h2>
            <p className="text-text-secondary mb-6 leading-relaxed">
              Our AI analyzes your wellness objectives and dietary preferences to create 
              the perfect blend every time. From morning energy boosts to post-workout 
              recovery drinks.
            </p>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-primary rounded-full"></div>
                <span className="text-text-primary">Energy & Focus Enhancement</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-primary rounded-full"></div>
                <span className="text-text-primary">Immune System Support</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-primary rounded-full"></div>
                <span className="text-text-primary">Post-Workout Recovery</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-primary rounded-full"></div>
                <span className="text-text-primary">Digestive Health</span>
              </div>
            </div>
          </div>
          <div className="relative">
            <div className="bg-gradient-to-br from-primary/10 to-accent/10 rounded-xl p-6">
              <div className="bg-surface rounded-lg p-4 shadow-card">
                <h3 className="font-semibold text-text-primary mb-2">
                  🥬 Green Energy Blast
                </h3>
                <p className="text-sm text-text-secondary mb-3">
                  Perfect for morning energy boost
                </p>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-text-secondary">Prep time:</span>
                    <span className="text-text-primary">5 min</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-text-secondary">Goal:</span>
                    <span className="text-primary font-medium">Energy</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="text-center bg-gradient-to-br from-primary to-accent rounded-xl p-8 sm:p-12 text-white">
        <h2 className="text-3xl sm:text-4xl font-bold mb-4">
          Ready to Transform Your Wellness Journey?
        </h2>
        <p className="text-xl opacity-90 mb-8 max-w-2xl mx-auto">
          Join thousands of users who are already creating personalized recipes 
          that fuel their healthy lifestyle.
        </p>
        <Link
          to="/generate"
          className="inline-flex items-center space-x-2 bg-white text-primary px-8 py-4 rounded-lg font-semibold hover:shadow-lg transition-all duration-300 text-lg"
        >
          <span>Generate Your First Recipe</span>
          <ArrowRight className="w-5 h-5" />
        </Link>
      </div>
    </div>
  )
}

export default HomePage