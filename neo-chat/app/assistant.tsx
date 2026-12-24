"use client";

import Link from "next/link";
import { ArrowLeftIcon } from "lucide-react";
import { useRef } from "react";
import { AssistantRuntimeProvider } from "@assistant-ui/react";
import { useChatRuntime } from "@assistant-ui/react-ai-sdk";
import { Thread } from "@/components/assistant-ui/thread";
import { SidebarInset, SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/app-sidebar";
import { Logo } from "@/components/Logo";
import { UserMenu } from "@/components/auth/user-menu";
import { SavedChatsProvider } from "@/lib/saved-chats";
import { ShareChatButton } from "@/components/assistant-ui/saved-chats";
import { ThemeToggle } from "@/components/theme-toggle";
import { TypingSoundToggle } from "@/components/typing-sound";
import { NanoImageProvider, useNanoImage } from "@/lib/nano-image";

export const Assistant = () => (
  <NanoImageProvider>
    <AssistantInner />
  </NanoImageProvider>
);

const AssistantInner = () => {
  const { nanoRef, takePhotos, recordSent, personaRef, styleRef } = useNanoImage();
  const runtimeRef = useRef<{ thread: { getState: () => { messages: readonly { id: string; role: string }[] } } } | null>(null);
  const runtime = useChatRuntime({
    api: "/api/chat",
    // Read on every request, so the Nano Image button takes effect immediately.
    headers: async () => {
      const photos = takePhotos();
      if (photos.length > 0) {
        // Show the sent photos inside the user's message bubble.
        const last = runtimeRef.current?.thread.getState().messages.filter((m) => m.role === "user").at(-1);
        if (last) recordSent(last.id, photos.map((p) => p.preview));
      }
      return {
        "x-nano-image": nanoRef.current ? "1" : "0",
        "x-persona": personaRef.current,
        "x-style": styleRef.current,
        // Attached photos switch the request into photo-edit mode.
        "x-edit-images": photos.map((p) => p.url).join(","),
        "x-edit-paths": photos.map((p) => p.path).join(","),
      };
    },
  });

  runtimeRef.current = runtime;

  return (
    <AssistantRuntimeProvider runtime={runtime}>
      <SavedChatsProvider>
      <SidebarProvider>
        <AppSidebar />
        <SidebarInset>
          <header className="border-ink/5 bg-cream/80 sticky top-0 z-20 flex h-16 shrink-0 items-center justify-between gap-2 border-b px-4 backdrop-blur-md">
            <div className="flex items-center gap-3">
              <SidebarTrigger />
              <Link
                href="/?home=1"
                title="Back to the home page"
                className="press ring-ink/10 bg-paper text-ink/80 hover:text-ink inline-flex h-9 items-center gap-1.5 rounded-xl px-3 text-sm font-semibold ring-1"
              >
                <ArrowLeftIcon className="size-4" />
                <span className="hidden sm:inline">Home</span>
              </Link>
              <Logo />
            </div>
            <div className="flex items-center gap-2">
              <ShareChatButton />
              <TypingSoundToggle />
              <ThemeToggle />
              <UserMenu />
            </div>
          </header>
          <Thread />
        </SidebarInset>
      </SidebarProvider>
      </SavedChatsProvider>
    </AssistantRuntimeProvider>
  );
};
