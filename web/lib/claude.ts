import { selectModel } from './modelRouter'
import type { Complexity } from './modelRouter'

export interface GenerateParams {
  appName: string
  description: string
  category: string
  monetization: string
  complexity?: Complexity
  plan?: string
}

export interface GeneratedApp {
  swiftCode: string
  projectYml: string
  infoPlist: string
  appStoreAssets?: {
    title: string
    subtitle: string
    description: string
    keywords: string
  }
}

const DEMO_SWIFT = `import SwiftUI

struct ContentView: View {
    @State private var count = 0

    var body: some View {
        VStack(spacing: 32) {
            Text("Counter")
                .font(.largeTitle)
                .fontWeight(.bold)

            Text("\\(count)")
                .font(.system(size: 72, weight: .thin, design: .rounded))
                .foregroundColor(.blue)

            HStack(spacing: 24) {
                Button(action: { count -= 1 }) {
                    Image(systemName: "minus.circle.fill")
                        .font(.system(size: 44))
                        .foregroundColor(.secondary)
                }

                Button(action: { count += 1 }) {
                    Image(systemName: "plus.circle.fill")
                        .font(.system(size: 44))
                        .foregroundColor(.blue)
                }
            }

            Button("Reset") {
                count = 0
            }
            .foregroundColor(.secondary)
        }
    }
}

#Preview {
    ContentView()
}`

const DEMO_PROJECT_YML = `name: CounterApp
options:
  bundleIdPrefix: com.yourname
  deploymentTarget:
    iOS: "17.0"
targets:
  CounterApp:
    type: application
    platform: iOS
    sources: [Sources]
    settings:
      base:
        PRODUCT_BUNDLE_IDENTIFIER: com.yourname.counterapp
        MARKETING_VERSION: 1.0.0`

const DEMO_INFO_PLIST = `<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN"
  "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
  <key>CFBundleName</key>
  <string>Counter</string>
  <key>CFBundleDisplayName</key>
  <string>Counter</string>
  <key>CFBundleIdentifier</key>
  <string>com.yourname.counterapp</string>
  <key>CFBundleVersion</key>
  <string>1</string>
  <key>CFBundleShortVersionString</key>
  <string>1.0</string>
  <key>UILaunchScreen</key>
  <dict/>
</dict>
</plist>`

async function callOpenRouter(model: string, messages: { role: string; content: string }[], apiKey: string): Promise<string> {
  const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${apiKey}`,
      'HTTP-Referer': 'https://100x.app',
      'X-Title': '100x App Builder',
    },
    body: JSON.stringify({ model, messages, max_tokens: 4000 }),
  })

  if (!response.ok) return ''
  const data = await response.json() as { choices?: Array<{ message?: { content?: string } }> }
  return data.choices?.[0]?.message?.content ?? ''
}

export async function generateApp(params: GenerateParams): Promise<GeneratedApp> {
  const apiKey = process.env.OPENROUTER_API_KEY
  if (!apiKey) {
    return {
      swiftCode: DEMO_SWIFT,
      projectYml: DEMO_PROJECT_YML,
      infoPlist: DEMO_INFO_PLIST,
    }
  }

  const complexity = params.complexity ?? 'standard'
  const plan = params.plan ?? 'builder'
  const model = selectModel(complexity, plan as 'starter' | 'builder' | 'studio' | 'credits')

  const userPrompt = `Create a complete, production-ready native SwiftUI iOS app:

App Name: ${params.appName}
Description: ${params.description}
Category: ${params.category}
Monetization: ${params.monetization}
Complexity: ${complexity}

Requirements:
- Return ONLY valid Swift code, no markdown, no explanations
- Beautiful, Apple HIG-compliant UI
- Handle all edge cases
- If monetization is "Monthly subscription", include a simple paywall view
- If "One-time IAP", include a purchase prompt
- Use SF Symbols throughout
- Dark mode support`

  const swiftCode = await callOpenRouter(
    model,
    [
      {
        role: 'system',
        content: 'You are a senior iOS engineer at Apple. Generate complete, production-ready native SwiftUI iOS apps. Return ONLY valid Swift code. No markdown code blocks, no explanations.',
      },
      { role: 'user', content: userPrompt },
    ],
    apiKey,
  )

  if (!swiftCode) {
    return { swiftCode: DEMO_SWIFT, projectYml: DEMO_PROJECT_YML, infoPlist: DEMO_INFO_PLIST }
  }

  const safeName = params.appName.replace(/\s+/g, '')

  return {
    swiftCode,
    projectYml: DEMO_PROJECT_YML.replace(/CounterApp/g, safeName).replace(/counterapp/g, safeName.toLowerCase()),
    infoPlist: DEMO_INFO_PLIST.replace(/Counter/g, params.appName),
  }
}

export async function generateAppStoreAssets(params: {
  appName: string
  description: string
  category: string
}): Promise<{ title: string; subtitle: string; description: string; keywords: string }> {
  const apiKey = process.env.OPENROUTER_API_KEY
  if (!apiKey) {
    return {
      title: params.appName,
      subtitle: 'The smartest way to get things done',
      description: `${params.appName} is a beautiful, powerful app for ${params.category.toLowerCase()}. Built for iOS with a focus on simplicity and performance.`,
      keywords: `${params.category.toLowerCase()}, productivity, iOS, mobile, app`,
    }
  }

  const content = await callOpenRouter(
    'google/gemini-flash-1.5',
    [
      {
        role: 'system',
        content: 'You are an expert App Store optimization specialist. Return ONLY valid JSON with keys: title (30 chars max), subtitle (30 chars max), description (4000 chars max), keywords (comma-separated, 100 chars max).',
      },
      {
        role: 'user',
        content: `Generate App Store metadata for:
App Name: ${params.appName}
Description: ${params.description}
Category: ${params.category}

Return JSON only.`,
      },
    ],
    apiKey,
  )

  try {
    const cleaned = content.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim()
    const parsed = JSON.parse(cleaned) as { title?: string; subtitle?: string; description?: string; keywords?: string }
    return {
      title: parsed.title ?? params.appName,
      subtitle: parsed.subtitle ?? '',
      description: parsed.description ?? '',
      keywords: parsed.keywords ?? '',
    }
  } catch {
    return {
      title: params.appName,
      subtitle: 'The smartest way to get things done',
      description: params.description,
      keywords: params.category.toLowerCase(),
    }
  }
}

export async function generateAppIdea(): Promise<{
  name: string
  description: string
  monetization: string
  category: string
}> {
  const apiKey = process.env.OPENROUTER_API_KEY
  if (!apiKey) {
    const fallbacks = [
      {
        name: 'HabitFlow',
        description: 'A beautiful habit tracker with daily streaks, smart reminders, and weekly progress reports. Users set up to 10 habits, get nudged at their preferred times, and see a heatmap of their consistency. HealthKit integration for sleep and exercise habits.',
        monetization: 'Monthly subscription',
        category: 'Health',
      },
      {
        name: 'SpendLens',
        description: 'Point your camera at a receipt and it instantly parses and categorizes every item. Weekly spending summaries, custom budget categories, and push alerts when you\'re nearing limits. No bank connection required — 100% private.',
        monetization: 'Monthly subscription',
        category: 'Finance',
      },
    ]
    return fallbacks[Math.floor(Math.random() * fallbacks.length)]
  }

  const content = await callOpenRouter(
    'google/gemini-flash-1.5',
    [
      {
        role: 'system',
        content: 'You are an expert app strategist. Generate profitable iOS app ideas that: (1) solve a real problem, (2) have proven demand, (3) can be built in SwiftUI, (4) justify $0.99-$9.99/month subscription. Return ONLY valid JSON.',
      },
      {
        role: 'user',
        content: 'Generate ONE winning iOS app idea with high revenue potential. Return JSON with keys: name (string), description (2-3 sentences describing the core features and user flow), monetization ("Monthly subscription" | "One-time IAP" | "Free"), category (one of: Productivity, Health, Finance, Games, Social, Utilities, Education, Entertainment).',
      },
    ],
    apiKey,
  )

  try {
    const cleaned = content.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim()
    const parsed = JSON.parse(cleaned) as { name?: string; description?: string; monetization?: string; category?: string }
    return {
      name: parsed.name ?? 'FocusFlow',
      description: parsed.description ?? 'A productivity app with beautiful design.',
      monetization: parsed.monetization ?? 'Monthly subscription',
      category: parsed.category ?? 'Productivity',
    }
  } catch {
    return {
      name: 'FocusFlow',
      description: 'A minimalist focus timer with Pomodoro sessions, streak tracking, and beautiful animations. Users set 25-minute deep work blocks, take guided breaks, and see their weekly productivity score.',
      monetization: 'Monthly subscription',
      category: 'Productivity',
    }
  }
}
