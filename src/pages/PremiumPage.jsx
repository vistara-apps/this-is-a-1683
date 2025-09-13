import React from 'react'
import { Crown, Check, Sparkles, Calendar, Users, Zap } from 'lucide-react'
import { useUser } from '../contexts/UserContext'

const PremiumPage = () => {
  const { isPremium, setPremium, isAuthenticated } = useUser()

  const handleUpgrade = () => {
    if (!isAuthenticated) {
      alert('Please sign in to upgrade to premium')
      return
    }
    
    // Mock payment process - in real app, integrate with Stripe
    setPremium(true)
    alert('Welcome to Vitality Blend AI Premium! 🎉')
  }

  const features = [
    {
      icon: <Calendar className="w-6 h-6" />,
      title: 'Weekly Meal Plans',
      description: 'Get complete weekly meal plans with complementary recipes and shopping lists.',
      premium: true,
    },
    {
      icon: <Sparkles className="w-6 h-6" />,
      title: 'Advanced AI Recipes',
      description: 'Access to our most sophisticated recipe generation with ingredient substitutions.',
      premium: true,
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: 'Nutritionist Chat',
      description: 'Direct access to certified nutritionists for personalized advice.',
      premium: true,
    },
    {
      icon: <Zap className="w-6 h-6" />,
      title: 'Unlimited Generation',
      description: 'Generate unlimited recipes without any daily limits.',
      premium: true,
    },
  ]

  const freeFeatures = [
    'Basic recipe generation',
    'Community recipe discovery',
    'Save up to 10 recipes',
    'Basic dietary preferences',
  ]

  const premiumFeatures = [
    'Everything in Free',
    'Weekly meal planning',
    'Advanced AI recipe generation',
    'Unlimited saved recipes',
    'Nutritionist chat support',
    'Ingredient delivery integration',
    'Exclusive premium recipes',
    'Advanced dietary customization',
    'Recipe nutrition analysis',
    'Shopping list generation',
  ]

  if (isPremium) {
    return (
      <div className="py-8">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-gradient-to-br from-accent to-primary rounded-full flex items-center justify-center mx-auto mb-4">
            <Crown className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-text-primary mb-4">
            Welcome to Premium! 👑
          </h1>
          <p className="text-lg text-text-secondary">
            You have access to all premium features
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {features.map((feature, index) => (
            <div key={index} className="card text-center">
              <div className="w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center text-white mx-auto mb-4">
                {feature.icon}
              </div>
              <h3 className="text-lg font-semibold text-text-primary mb-2">
                {feature.title}
              </h3>
              <p className="text-text-secondary text-sm">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        <div className="card text-center bg-gradient-to-br from-primary/5 to-accent/5">
          <h2 className="text-2xl font-bold text-text-primary mb-4">
            Premium Member Benefits
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left max-w-2xl mx-auto">
            {premiumFeatures.map((feature, index) => (
              <div key={index} className="flex items-center space-x-2">
                <Check className="w-5 h-5 text-primary flex-shrink-0" />
                <span className="text-text-primary">{feature}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="py-8">
      <div className="text-center mb-12">
        <h1 className="text-3xl sm:text-4xl font-bold text-text-primary mb-4">
          Upgrade to Premium
        </h1>
        <p className="text-lg text-text-secondary">
          Unlock advanced features and take your wellness journey to the next level
        </p>
      </div>

      {/* Pricing Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
        {/* Free Plan */}
        <div className="card">
          <div className="text-center mb-6">
            <h3 className="text-2xl font-bold text-text-primary mb-2">Free</h3>
            <div className="text-4xl font-bold text-text-primary mb-2">$0</div>
            <p className="text-text-secondary">Perfect for getting started</p>
          </div>
          
          <ul className="space-y-3 mb-8">
            {freeFeatures.map((feature, index) => (
              <li key={index} className="flex items-center space-x-2">
                <Check className="w-5 h-5 text-primary" />
                <span className="text-text-primary">{feature}</span>
              </li>
            ))}
          </ul>
          
          <button className="w-full btn-secondary" disabled>
            Current Plan
          </button>
        </div>

        {/* Premium Plan */}
        <div className="relative">
          <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
            <span className="bg-gradient-to-r from-primary to-accent text-white px-4 py-1 rounded-full text-sm font-medium">
              Most Popular
            </span>
          </div>
          
          <div className="card border-2 border-primary">
            <div className="text-center mb-6">
              <div className="flex items-center justify-center space-x-2 mb-2">
                <Crown className="w-6 h-6 text-accent" />
                <h3 className="text-2xl font-bold text-text-primary">Premium</h3>
              </div>
              <div className="text-4xl font-bold text-text-primary mb-2">
                $5<span className="text-lg text-text-secondary">/month</span>
              </div>
              <p className="text-text-secondary">Everything you need for optimal wellness</p>
            </div>
            
            <ul className="space-y-3 mb-8">
              {premiumFeatures.map((feature, index) => (
                <li key={index} className="flex items-center space-x-2">
                  <Check className="w-5 h-5 text-primary" />
                  <span className="text-text-primary">{feature}</span>
                </li>
              ))}
            </ul>
            
            <button
              onClick={handleUpgrade}
              className="w-full bg-gradient-to-r from-primary to-accent text-white py-4 rounded-lg font-semibold hover:shadow-lg transition-all duration-300"
            >
              Upgrade to Premium
            </button>
          </div>
        </div>
      </div>

      {/* Feature Highlights */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {features.map((feature, index) => (
          <div key={index} className="card text-center hover:shadow-lg transition-all duration-300">
            <div className="w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center text-white mx-auto mb-4">
              {feature.icon}
            </div>
            <h3 className="text-lg font-semibold text-text-primary mb-2">
              {feature.title}
            </h3>
            <p className="text-text-secondary text-sm">
              {feature.description}
            </p>
          </div>
        ))}
      </div>

      {/* FAQ Section */}
      <div className="mt-16">
        <h2 className="text-2xl font-bold text-text-primary text-center mb-8">
          Frequently Asked Questions
        </h2>
        <div className="space-y-4 max-w-3xl mx-auto">
          <div className="card">
            <h3 className="font-semibold text-text-primary mb-2">
              Can I cancel my subscription anytime?
            </h3>
            <p className="text-text-secondary">
              Yes, you can cancel your subscription at any time. You'll continue to have access 
              to premium features until the end of your billing period.
            </p>
          </div>
          <div className="card">
            <h3 className="font-semibold text-text-primary mb-2">
              Do you offer refunds?
            </h3>
            <p className="text-text-secondary">
              We offer a 30-day money-back guarantee if you're not satisfied with your premium experience.
            </p>
          </div>
          <div className="card">
            <h3 className="font-semibold text-text-primary mb-2">
              What payment methods do you accept?
            </h3>
            <p className="text-text-secondary">
              We accept all major credit cards, PayPal, and Apple Pay for your convenience.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default PremiumPage