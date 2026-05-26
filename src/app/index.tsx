import { ChatInput } from "@/components/chat-input";
import { ChatMessage, Message } from "@/components/chat-message";
import { ModelLoader } from "@/components/model-loader";
import { Button } from "@/components/ui/button";
import { Text } from "@/components/ui/text";
import { SymbolView } from "expo-symbols";
import { useEffect, useRef, useState } from "react";
import {
  Clipboard,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  SafeAreaView,
  ScrollView,
  View,
} from "react-native";

const SUGGESTIONS = [
  {
    title: "Write a React Native hook",
    subtitle: "for dark/light theme switching",
    prompt: "Write a React Native typescript hook for theme toggling",
  },
  {
    title: "Explain consensus protocols",
    subtitle: "differences between PoW and PoS",
    prompt:
      "Explain the main differences between proof of work and proof of stake",
  },
  {
    title: "Draft a client email",
    subtitle: "asking for feedback on a project",
    prompt:
      "Draft a polite email to a client requesting feedback on a completed project",
  },
  {
    title: "Optimize LCP performance",
    subtitle: "how to improve Largest Contentful Paint",
    prompt:
      "Analyze why performance optimization is critical for Largest Contentful Paint (LCP) and how to improve it",
  },
];

export default function Index() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);

  // Model loading state
  const [isModelLoaded, setIsModelLoaded] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);
  const [downloadProgress, setDownloadProgress] = useState(0);

  const scrollViewRef = useRef<ScrollView>(null);

  const startDownload = () => {
    setIsDownloading(true);
    setDownloadProgress(0);
    let currentProgress = 0;
    const interval = setInterval(() => {
      currentProgress += 0.02;
      if (currentProgress >= 1) {
        clearInterval(interval);
        setDownloadProgress(1);
        setTimeout(() => {
          setIsModelLoaded(true);
          setIsDownloading(false);
        }, 600);
      } else {
        setDownloadProgress(currentProgress);
      }
    }, 50);
  };

  // Automatically scroll to bottom when messages list updates
  useEffect(() => {
    if (scrollViewRef.current) {
      setTimeout(() => {
        scrollViewRef.current?.scrollToEnd({ animated: true });
      }, 100);
    }
  }, [messages, isGenerating]);

  const copyToClipboard = (text: string) => {
    if (Platform.OS === "web") {
      navigator.clipboard.writeText(text);
    } else {
      Clipboard.setString(text);
    }
  };

  const generateMockResponse = (userPrompt: string): string => {
    const promptLower = userPrompt.toLowerCase();

    if (promptLower.includes("hook") || promptLower.includes("typescript")) {
      return `Here is a custom React Native hook for theme toggling in TypeScript:

\`\`\`typescript
import { useState, useEffect } from 'react';
import { useColorScheme } from 'react-native';

export function useThemeToggle() {
  const systemScheme = useColorScheme();
  const [theme, setTheme] = useState<'light' | 'dark'>(systemScheme ?? 'dark');

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  return {
    theme,
    isDark: theme === 'dark',
    toggleTheme,
  };
}
\`\`\`

### Features of this hook:
1. **System Default**: Defaults to the active system color scheme.
2. **State Management**: Provides toggling functionality via \`toggleTheme()\`.
3. **Type Safety**: Fully typed with strict TS types.`;
    }

    if (
      promptLower.includes("consensus") ||
      promptLower.includes("pow") ||
      promptLower.includes("pos") ||
      promptLower.includes("stake")
    ) {
      return `Consensus mechanisms are critical for validating transactions on a blockchain. Here is a comparison of **Proof of Work (PoW)** and **Proof of Stake (PoS)**:

| Feature | Proof of Work (PoW) | Proof of Stake (PoS) |
| :--- | :--- | :--- |
| **Validation Method** | Computational solving (Mining) | Token locking (Staking) |
| **Energy Consumption** | Very high (requires ASIC miners) | Minimal (runs on standard servers) |
| **Security Mechanism** | 51% CPU power takeover | 51% of staked tokens takeover |
| **Examples** | Bitcoin, Litecoin | Ethereum, Solana, Cardano |

### Key takeaways:
- **PoW** relies on physical energy and computing hardware to validate blocks.
- **PoS** replaces miners with validators who lock up coins as collateral, making it highly scalable and environmentally friendly.`;
    }

    if (promptLower.includes("email") || promptLower.includes("client")) {
      return `Here is a polite draft email to send to your client:

***

**Subject:** Feedback on [Project Name] - [Your Name/Company]

Hi [Client Name],

I hope you’re doing well.

Now that we have successfully wrapped up **[Project Name]**, I would love to hear your thoughts. Getting your feedback is incredibly valuable to me and helps ensure I keep delivering the best service possible.

Could you share a brief reply or fill out a quick assessment of:
- What parts of the project went smoothest for you?
- Are there any areas where we could improve communication or execution?

It was a pleasure collaborating with you on this project, and I look forward to working together again in the future.

Best regards,

**[Your Name]**  
[Your Title]  
[Contact Information]  

***`;
    }

    if (
      promptLower.includes("lcp") ||
      promptLower.includes("paint") ||
      promptLower.includes("performance")
    ) {
      return `**Largest Contentful Paint (LCP)** measures when the main content of a page has likely loaded. It is a critical Core Web Vital.

### Why LCP optimization matters:
- **User Retention**: Pages that load the main content faster retain users longer.
- **SEO Ranking**: Google actively uses LCP as a ranking factor.

### How to optimize LCP:
1. **Optimize Hero Images**: Use modern formats (WebP/AVIF), compress assets, and set \`fetchpriority="high"\` for key media.
2. **Reduce CSS Blockers**: Minimize render-blocking styles and defer non-essential scripts.
3. **Leverage CDN Caching**: Store assets closer to your users to reduce server response times.`;
    }

    return `Hi! I am **Tether Bot**, your offline AI assistant. 

Since I'm currently running in **offline configuration mode**, I am generating simulated responses based on your input:

> "${userPrompt}"

You can try using any of the following triggers to see specific code or document generation:
- Ask for a **"hook"** (React Native code snippet)
- Ask about **"PoW/PoS consensus"** (comparison tables)
- Ask for an **"email draft"** (client feedback templates)
- Ask about **"LCP"** (performance metrics)`;
  };

  const handleSend = (textToSend = input) => {
    if (!textToSend.trim() || isGenerating) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: textToSend,
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsGenerating(true);

    // Simulate response delay
    setTimeout(() => {
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: generateMockResponse(textToSend),
      };
      setMessages((prev) => [...prev, assistantMessage]);
      setIsGenerating(false);
    }, 1200);
  };

  const startNewChat = () => {
    setMessages([]);
    setInput("");
    setIsGenerating(false);
  };

  if (!isModelLoaded) {
    return (
      <ModelLoader
        onDownload={startDownload}
        isDownloading={isDownloading}
        progress={downloadProgress}
      />
    );
  }

  return (
    <SafeAreaView style={{ flex: 1 }} className="bg-background">
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={{ flex: 1 }}
        keyboardVerticalOffset={Platform.OS === "ios" ? 44 : 0}
      >
        {/* Header */}
        <View className="flex-row items-center justify-between px-4 py-3 border-b border-border/20 bg-background">
          <View className="flex-row items-center gap-1.5">
            <SymbolView
              name={{
                ios: "sparkles",
                android: "auto_awesome",
                web: "auto_awesome",
              }}
              tintColor="#009393"
              size={18}
            />
            <Text className="text-sm font-mono font-bold tracking-wider text-[#009393]">
              QVAC AI Assistant
            </Text>
          </View>

          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 rounded-md active:bg-secondary"
            onPress={startNewChat}
          >
            <SymbolView
              name={{ ios: "square.and.pencil", android: "edit", web: "edit" }}
              tintColor="#ffffff"
              size={18}
            />
          </Button>
        </View>

        {/* Chat History / Welcome Grid */}
        <View className="flex-1">
          {messages.length === 0 ? (
            <ScrollView
              contentContainerStyle={{ flexGrow: 1, justifyContent: "center" }}
              className="px-6"
            >
              <View className="items-center mb-8 gap-3">
                <View className="w-14 h-14 rounded-full bg-secondary border border-border/40 items-center justify-center shadow-lg shadow-black/50">
                  <SymbolView
                    name={{
                      ios: "sparkles",
                      android: "auto_awesome",
                      web: "auto_awesome",
                    }}
                    tintColor="#009393"
                    size={28}
                  />
                </View>
                <Text className="text-2xl font-bold tracking-tight text-center">
                  How can I help you today?
                </Text>
              </View>

              <View className="gap-3">
                {SUGGESTIONS.map((item, index) => (
                  <Pressable
                    key={index}
                    onPress={() => handleSend(item.prompt)}
                    className="p-4 bg-card border border-border/40 rounded-xl active:bg-secondary/40 transition-colors shadow-sm"
                  >
                    <Text className="font-semibold text-foreground text-sm">
                      {item.title}
                    </Text>
                    <Text className="text-xs text-muted-foreground mt-0.5">
                      {item.subtitle}
                    </Text>
                  </Pressable>
                ))}
              </View>
            </ScrollView>
          ) : (
            <ScrollView
              ref={scrollViewRef}
              className="flex-1"
              contentContainerStyle={{ paddingBottom: 24 }}
            >
              {messages.map((item) => (
                <ChatMessage
                  key={item.id}
                  message={item}
                  onCopy={copyToClipboard}
                />
              ))}

              {isGenerating && (
                <View className="self-start w-full flex-row gap-4 py-6 px-3 bg-black/20">
                  <View className="w-8 h-8 rounded-full bg-primary items-center justify-center border border-border/20 shadow-sm">
                    <SymbolView
                      name={{
                        ios: "sparkles",
                        android: "auto_awesome",
                        web: "auto_awesome",
                      }}
                      tintColor="#ffffff"
                      size={16}
                    />
                  </View>
                  <View className="flex-1 justify-center">
                    <Text className="text-sm font-mono text-muted-foreground animate-pulse">
                      Tether Bot is thinking...
                    </Text>
                  </View>
                </View>
              )}
            </ScrollView>
          )}
        </View>

        {/* Input Bar */}
        <View className="px-4 py-4 border-t border-border/10 bg-background">
          <ChatInput
            value={input}
            onChangeText={setInput}
            onSubmit={() => handleSend()}
            isGenerating={isGenerating}
          />
          <Text className="text-[10px] text-center text-muted-foreground/60 mt-2 font-sans">
            Tether Bot is in offline demo mode. Output responses are generated
            locally.
          </Text>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
