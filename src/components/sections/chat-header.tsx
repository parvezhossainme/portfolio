"use client";

import { Github, Lock, MessageCircle } from 'lucide-react';

import { PageHeader } from './page-header';

export function ChatHeader() {
  return (
    <PageHeader
      badge="Private Chat"
      icon={MessageCircle}
      title="Let's"
      accent="Talk"
      subtitle="A small private message thread. Sign in with GitHub to start a conversation; messages are kept in this demo's in-memory store and are not persisted across deployments."
      meta={[
        { icon: Lock, label: 'GitHub sign-in' },
        { icon: Github, label: 'Better Auth' },
      ]}
    />
  );
}
