import OpenAI from 'openai'

// Note: In a production app, the API key should be handled securely on the backend
// This is for demonstration purposes only
const openai = new OpenAI({
  apiKey: import.meta.env.VITE_OPENAI_API_KEY || 'demo-key',
  baseURL: "https://openrouter.ai/api/v1",
  dangerouslyAllowBrowser: true,
})

export async function generateRecipe(goals, dietaryRestrictions) {
  // Mock data for demo purposes when API key is not available
  if (!import.meta.env.VITE_OPENAI_API_KEY || import.meta.env.VITE_OPENAI_API_KEY === 'demo-key') {
    return generateMockRecipe(goals, dietaryRestrictions)
  }

  try {
    const prompt = `Create a personalized juice or smoothie recipe based on the following:

Wellness Goals: ${goals.join(', ')}
Dietary Restrictions: ${dietaryRestrictions.join(', ')}

Please provide a JSON response with the following structure:
{
  "name": "Recipe Name",
  "ingredients": ["ingredient1", "ingredient2", ...],
  "instructions": "Step by step instructions",
  "prepTime": 5,
  "goalTags": ["energy", "immunity"],
  "dietaryTags": ["vegan", "gluten-free"],
  "benefits": "Health benefits of this recipe",
  "complementaryBites": [
    {
      "name": "Bite Name",
      "description": "Description",
      "ingredients": ["ingredient1", "ingredient2"],
      "prepTime": 10,
      "link": "https://example.com/recipe"
    }
  ]
}`

    const response = await openai.chat.completions.create({
      model: 'google/gemini-2.0-flash-001',
      messages: [
        {
          role: 'system',
          content: 'You are a nutrition expert and wellness coach. Create healthy, delicious recipes that align with specific wellness goals and dietary restrictions.'
        },
        {
          role: 'user',
          content: prompt
        }
      ],
      temperature: 0.7,
    })

    const recipeText = response.choices[0].message.content
    
    // Parse JSON from the response
    const jsonMatch = recipeText.match(/\{[\s\S]*\}/)
    if (jsonMatch) {
      return JSON.parse(jsonMatch[0])
    } else {
      throw new Error('Failed to parse recipe JSON')
    }
  } catch (error) {
    console.error('AI recipe generation error:', error)
    return generateMockRecipe(goals, dietaryRestrictions)
  }
}

function generateMockRecipe(goals, dietaryRestrictions) {
  const mockRecipes = {
    energy: {
      name: "Tropical Energy Booster",
      ingredients: [
        "1 cup fresh pineapple chunks",
        "1 medium banana",
        "1/2 cup coconut water",
        "1 tsp fresh ginger",
        "1 tbsp chia seeds",
        "1/2 cup ice cubes"
      ],
      instructions: "Add all ingredients to your blender. Blend on high speed for 60-90 seconds until smooth and creamy. Pour into a tall glass and enjoy immediately for maximum nutritional benefits.",
      prepTime: 5,
      goalTags: ["energy", "hydration"],
      dietaryTags: getApplicableDietaryTags(dietaryRestrictions),
      benefits: "This tropical blend provides natural sugars for quick energy, electrolytes for hydration, and ginger for metabolism boost. The chia seeds add omega-3 fatty acids and fiber for sustained energy.",
      complementaryBites: [
        {
          name: "Energy Date Balls",
          description: "Raw energy balls made with dates, nuts, and coconut for sustained energy throughout the day.",
          ingredients: ["Medjool dates", "Almonds", "Coconut flakes"],
          prepTime: 15,
          link: "#"
        },
        {
          name: "Overnight Chia Pudding",
          description: "Prepare the night before for a perfect breakfast companion rich in omega-3s and fiber.",
          ingredients: ["Chia seeds", "Almond milk", "Vanilla extract"],
          prepTime: 5,
          link: "#"
        }
      ]
    },
    immunity: {
      name: "Immune Support Citrus Blend",
      ingredients: [
        "1 large orange, peeled",
        "1/2 lemon, juiced",
        "1 inch fresh turmeric root",
        "1 tsp fresh ginger",
        "1/4 cup carrot juice",
        "1 tbsp honey (optional)",
        "Pinch of black pepper"
      ],
      instructions: "Juice the orange and combine with lemon juice and carrot juice. Grate the turmeric and ginger, then blend everything together. Add honey to taste and a pinch of black pepper to enhance turmeric absorption.",
      prepTime: 7,
      goalTags: ["immunity", "anti-inflammatory"],
      dietaryTags: getApplicableDietaryTags(dietaryRestrictions),
      benefits: "Packed with vitamin C from citrus fruits, anti-inflammatory compounds from turmeric and ginger, and antioxidants from carrots. This blend supports immune function and reduces inflammation.",
      complementaryBites: [
        {
          name: "Turmeric Golden Bites",
          description: "Anti-inflammatory energy bites with turmeric, ginger, and coconut.",
          ingredients: ["Cashews", "Turmeric", "Coconut oil"],
          prepTime: 20,
          link: "#"
        }
      ]
    },
    detox: {
      name: "Green Detox Cleanse",
      ingredients: [
        "2 cups fresh spinach",
        "1 cucumber, peeled",
        "1 green apple",
        "1/2 lemon, juiced",
        "1 inch fresh ginger",
        "1 cup coconut water",
        "1 tbsp chlorella powder (optional)"
      ],
      instructions: "Wash all greens thoroughly. Combine spinach, cucumber, and apple in your juicer or high-speed blender. Add lemon juice, ginger, and coconut water. Blend until smooth and strain if desired.",
      prepTime: 8,
      goalTags: ["detox", "cleanse", "hydration"],
      dietaryTags: getApplicableDietaryTags(dietaryRestrictions),
      benefits: "This alkalizing blend supports liver detoxification, provides essential minerals, and helps flush toxins. The chlorophyll from greens supports cellular cleansing.",
      complementaryBites: [
        {
          name: "Spirulina Energy Bars",
          description: "Nutrient-dense bars with spirulina and superfoods for continued detox support.",
          ingredients: ["Spirulina", "Dates", "Almonds"],
          prepTime: 25,
          link: "#"
        }
      ]
    }
  }

  // Select recipe based on primary goal
  const primaryGoal = goals[0] || 'energy'
  const selectedRecipe = mockRecipes[primaryGoal] || mockRecipes.energy

  // Customize based on additional goals
  if (goals.includes('immunity') && primaryGoal !== 'immunity') {
    selectedRecipe.ingredients.push('1/2 tsp turmeric powder')
    selectedRecipe.goalTags.push('immunity')
  }

  return {
    ...selectedRecipe,
    id: Date.now().toString(),
    goalTags: [...new Set([...selectedRecipe.goalTags, ...goals])],
  }
}

function getApplicableDietaryTags(restrictions) {
  const tags = ['vegan', 'gluten-free', 'dairy-free']
  return tags.filter(tag => restrictions.includes(tag) || Math.random() > 0.5)
}