import { Component, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { SessionService } from '../../shared/session.service';
import {
  AI_ORCHESTRATOR_STEPS,
  AiLogMessage,
  AiStepDetail,
  CONVERGENCE_DOMAINS,
  CONVERGENCE_SCENARIOS,
  ConvergenceDomain,
  ConvergenceMetric,
  ConvergenceScenario,
  ConvergenceSynergy,
  ScenarioStep,
} from './storage-vault.data';

@Component({
  selector: 'app-storage-page',
  standalone: true,
  imports: [CommonModule, RouterLink],
  styles: [`
    @keyframes aiCablePulse {
      0% { stroke-dashoffset: 48; }
      100% { stroke-dashoffset: 0; }
    }
    .ai-cable-flow {
      stroke-dasharray: 6 8;
      animation: aiCablePulse 1.4s linear infinite;
    }
    .ai-cable-flow-reverse {
      stroke-dasharray: 4 6;
      animation: aiCablePulse 1.8s linear infinite reverse;
    }
    .ai-stage-node {
      transition: transform 0.25s ease, filter 0.25s ease;
      cursor: pointer;
    }
    .ai-stage-node:hover {
      transform: translateY(-2px);
      filter: brightness(1.12);
    }
    .ai-stage-node.active-node {
      transform: translateY(-2px);
    }
    .dialogue-card {
      background: rgba(18, 21, 26, 0.85);
      border: 1px solid rgba(255, 255, 255, 0.08);
      border-radius: 5px;
      transition: all 0.25s ease;
    }
    .dialogue-card:hover {
      border-color: rgba(56, 189, 248, 0.4);
      background: rgba(22, 26, 33, 0.95);
    }
    @keyframes photonBusPulse {
      0% { stroke-dashoffset: 40; }
      100% { stroke-dashoffset: 0; }
    }
    @keyframes photonBusPulseReverse {
      0% { stroke-dashoffset: 0; }
      100% { stroke-dashoffset: 40; }
    }
    @keyframes coreRipple {
      0% { r: 28; opacity: 0.8; }
      70% { r: 52; opacity: 0; }
      100% { r: 52; opacity: 0; }
    }
    @keyframes radarSpin {
      from { transform: rotate(0deg); }
      to { transform: rotate(360deg); }
    }
    .convergence-cable-flow {
      stroke-dasharray: 5 7;
      animation: photonBusPulse 1.5s linear infinite;
    }
    .convergence-cable-cross {
      stroke-dasharray: 4 6;
      animation: photonBusPulseReverse 2s linear infinite;
    }
    .convergence-core-ripple {
      animation: coreRipple 2.2s cubic-bezier(0.2, 0.8, 0.2, 1) infinite;
      transform-box: view-box;
      transform-origin: 380px 185px;
    }
    .convergence-radar-sweep {
      animation: radarSpin 12s linear infinite;
      transform-box: view-box;
      transform-origin: 380px 185px;
    }
    .pillar-node {
      transition: transform 0.25s cubic-bezier(0.16, 1, 0.3, 1), filter 0.25s ease;
      cursor: pointer;
    }
    .pillar-node:hover {
      transform: scale(1.02);
      filter: brightness(1.12);
    }
    .pillar-node.active-pillar {
      filter: drop-shadow(0 0 12px rgba(56, 189, 248, 0.4));
    }
    .scenario-step-item {
      transition: all 0.25s ease;
    }
    .scenario-step-item.step-active {
      border-left-width: 3px;
      background: rgba(56, 189, 248, 0.08);
    }
    :host-context([data-theme="light"]) .orch-terminal {
      background: #FFFFFF !important;
      color: #0F172A !important;
      border-color: #E2E8F0 !important;
    }
    :host-context([data-theme="light"]) .orch-panel,
    :host-context([data-theme="light"]) .orch-canvas,
    :host-context([data-theme="light"]) .orch-console {
      background: #F8FAFC !important;
      border-color: #E2E8F0 !important;
    }
    :host-context([data-theme="light"]) .orch-divider {
      border-color: #E2E8F0 !important;
    }
    :host-context([data-theme="light"]) .orch-eng-chip {
      background: #FFFFFF !important;
      border-color: #CBD5E1 !important;
    }
    :host-context([data-theme="light"]) .orch-title-text {
      color: #0F172A !important;
    }
    :host-context([data-theme="light"]) .orch-muted-text {
      color: #475569 !important;
    }
    :host-context([data-theme="light"]) .orch-idle-cable {
      stroke: #CBD5E1 !important;
    }
    :host-context([data-theme="light"]) .ai-stage-node rect {
      fill: #FFFFFF !important;
      stroke: #CBD5E1 !important;
    }
    :host-context([data-theme="light"]) .ai-stage-node.active-node rect {
      fill: #EFF6FF !important;
      stroke: #0066FF !important;
    }
    :host-context([data-theme="light"]) .ai-stage-node text[fill="#FFF"] {
      fill: #0F172A !important;
    }
    :host-context([data-theme="light"]) .dialogue-card {
      background: #FFFFFF;
      border-color: #E2E8F0;
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.04);
    }
    :host-context([data-theme="light"]) .dialogue-card:hover {
      border-color: #0066FF;
      box-shadow: 0 4px 14px rgba(0, 102, 255, 0.1);
    }
    :host-context([data-theme="light"]) .dialogue-body {
      color: #1E293B !important;
    }
    :host-context([data-theme="light"]) .dialogue-code {
      background: #F1F5F9 !important;
      border-color: #E2E8F0 !important;
      color: #0F172A !important;
    }
    :host-context([data-theme="light"]) .step-pill {
      background: #FFFFFF !important;
      border-color: #CBD5E1 !important;
      color: #64748B !important;
    }
    :host-context([data-theme="light"]) .step-pill.active-pill {
      background: #0066FF !important;
      border-color: #0066FF !important;
      color: #FFFFFF !important;
    }
    :host-context([data-theme="light"]) #convergence-ecosystem .pillar-node rect[fill="#14181F"] {
      fill: #FFFFFF !important;
      stroke: #CBD5E1 !important;
    }
    :host-context([data-theme="light"]) #convergence-ecosystem .pillar-node.active-pillar rect[fill="#14181F"] {
      fill: #EFF6FF !important;
      stroke: #0066FF !important;
    }
    :host-context([data-theme="light"]) #convergence-ecosystem .pillar-node text[fill="#FFFFFF"] {
      fill: #0F172A !important;
    }
    :host-context([data-theme="light"]) #convergence-ecosystem .pillar-node text[fill="#8E99A8"] {
      fill: #475569 !important;
    }
    :host-context([data-theme="light"]) #convergence-ecosystem .pillar-node text[fill="#667080"] {
      fill: #64748B !important;
    }
    :host-context([data-theme="light"]) #convergence-ecosystem .pillar-node circle[fill="#14181F"] {
      fill: #FFFFFF !important;
      stroke: #0066FF !important;
    }
    :host-context([data-theme="light"]) #convergence-ecosystem .pillar-node circle[fill="#1B222C"] {
      fill: #EFF6FF !important;
      stroke: rgba(0, 102, 255, 0.3) !important;
    }
    :host-context([data-theme="light"]) #convergence-ecosystem .pillar-node text[fill="#FFF"] {
      fill: #0F172A !important;
    }
    :host-context([data-theme="light"]) #convergence-ecosystem text[fill="#888"] {
      fill: #64748B !important;
    }
    :host-context([data-theme="light"]) .scenario-step-item.step-active {
      background: rgba(0, 102, 255, 0.06);
    }
  `],
  template: `
    <div class="min-h-screen bg-[var(--bg)] text-[var(--text-1)]">
      <header class="sticky top-0 z-40 bg-[var(--bg)]/90 backdrop-blur-md border-b border-[var(--border)]">
        <div class="max-w-[1120px] mx-auto px-4 sm:px-8 h-14 flex items-center justify-between gap-4 font-mono-tech text-xs">
          <a routerLink="/" class="text-[var(--text-1)] hover:text-[var(--accent-text)] font-bold no-underline flex items-center gap-2">
            <span>←</span>
            <span>Le Van Tuan · Portfolio</span>
          </a>
          <button
            type="button"
            (click)="sessionService.toggleTheme()"
            class="h-8 px-2.5 rounded-sm border border-[var(--border)] bg-[var(--surface-2)] hover:border-[var(--accent)] text-[var(--text-1)] cursor-pointer"
          >
            {{ sessionService.currentTheme() === 'light' ? '☀️ LIGHT' : '🌙 DARK' }}
          </button>
        </div>
      </header>

      <main class="max-w-[1120px] mx-auto px-4 sm:px-8 py-10">
        <div class="font-mono-tech text-[11px] font-bold tracking-wider text-[var(--accent-text)] uppercase mb-2">
          // STORAGE VAULT · /storage
        </div>
        <h1 class="font-mono-tech text-2xl sm:text-3xl font-bold text-[var(--text-1)] mb-2 tracking-tight">
          Static Storage &amp; Knowledge Vault
        </h1>
        <p class="text-[var(--text-2)] text-xs sm:text-sm max-w-2xl leading-relaxed mb-8">
          Direct access to self-contained engineering documentation, Cisco CCNA–CCNP Study Hub, Design Console, the 8-Phase AI Orchestration System, and the Grand Unified Convergence Ecosystem.
        </p>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <!-- 01 / COMMAND -->
          <article class="p-5 sm:p-6 rounded-md border border-[var(--border)] bg-[var(--surface-2)] hover:border-[var(--accent)] transition-all flex flex-col justify-between gap-5">
            <div>
              <div class="flex items-center justify-between gap-2 pb-3 mb-4 border-b border-[var(--border)] font-mono-tech text-[11px]">
                <span class="px-2 py-0.5 rounded-sm font-bold bg-[var(--accent)] text-[#090F1C]">01 / COMMAND</span>
                <span class="text-[var(--text-3)]">/storage/command/</span>
              </div>
              <h2 class="font-mono-tech text-lg sm:text-xl font-bold text-[var(--text-1)] mb-1">
                Study Hub · English &amp; Cisco CCNA–CCNP
              </h2>
              <div class="font-mono-tech text-xs text-[var(--accent-text)] font-medium mb-3">
                136 English Lessons · 77 Cisco Command Groups · 60 Labs · 13 Guides
              </div>
              <p class="text-xs sm:text-sm text-[var(--text-2)] leading-relaxed mb-4">
                Interactive reference for Cisco CCNA–CCNP CLI commands, practice labs, CCNA handbooks, and English for IT (A1–C1).
              </p>
              <div class="flex flex-wrap gap-2">
                <a href="/storage/command/cisco.html" target="_blank" rel="noopener noreferrer"
                  class="font-mono-tech text-[11px] font-semibold px-2.5 py-1 rounded-sm bg-[var(--bg)] text-[var(--text-1)] border border-[var(--border)] hover:border-[var(--accent)] no-underline">
                  Cisco Docs ↗
                </a>
                <a href="/storage/command/english.html" target="_blank" rel="noopener noreferrer"
                  class="font-mono-tech text-[11px] font-semibold px-2.5 py-1 rounded-sm bg-[var(--bg)] text-[var(--text-1)] border border-[var(--border)] hover:border-[var(--accent)] no-underline">
                  English Hub ↗
                </a>
                <a routerLink="/docs"
                  class="font-mono-tech text-[11px] font-semibold px-2.5 py-1 rounded-sm bg-[var(--bg)] text-[var(--accent-text)] border border-[var(--accent)]/40 hover:border-[var(--accent)] no-underline">
                  Docs Practice UI (/docs) →
                </a>
                <a routerLink="/a1-a2"
                  class="font-mono-tech text-[11px] font-semibold px-2.5 py-1 rounded-sm bg-[var(--bg)] text-[var(--accent-text)] border border-[var(--accent)]/40 hover:border-[var(--accent)] no-underline">
                  Checklist A1 - A2 (/a1-a2) →
                </a>
              </div>
            </div>
            <div class="pt-3 border-t border-[var(--border)] flex justify-end">
              <a href="/storage/command/index.html" target="_blank" rel="noopener noreferrer"
                class="h-9 px-4 rounded-sm font-mono-tech text-xs font-bold uppercase tracking-wider bg-[var(--accent)] text-[#090F1C] hover:brightness-110 border border-[var(--accent)] inline-flex items-center gap-2 no-underline">
                <span>OPEN COMMAND HUB</span><span>↗</span>
              </a>
            </div>
          </article>

          <!-- 02 / DESIGN SYSTEM -->
          <article class="p-5 sm:p-6 rounded-md border border-[var(--border)] bg-[var(--surface-2)] hover:border-[var(--accent)] transition-all flex flex-col justify-between gap-5">
            <div>
              <div class="flex items-center justify-between gap-2 pb-3 mb-4 border-b border-[var(--border)] font-mono-tech text-[11px]">
                <span class="px-2 py-0.5 rounded-sm font-bold bg-[var(--accent)] text-[#090F1C]">02 / DESIGN SYSTEM</span>
                <span class="text-[var(--text-3)]">/storage/design_system/</span>
              </div>
              <h2 class="font-mono-tech text-lg sm:text-xl font-bold text-[var(--text-1)] mb-1">
                Design Console · Unified Design System
              </h2>
              <div class="font-mono-tech text-xs text-[var(--accent-text)] font-medium mb-3">
                Tone 01–08 Studio · Semantic Tokens · IT Fleet &amp; Topology UI
              </div>
              <p class="text-xs sm:text-sm text-[var(--text-2)] leading-relaxed mb-4">
                Enterprise Design Console with typography scales, semantic color tokens, Tone 07/08 technical blueprints, and IT fleet views.
              </p>
              <div class="flex flex-wrap gap-2 mb-3">
                <a href="/storage/design_system/tone_design_elt.html" target="_blank" rel="noopener noreferrer"
                  class="font-mono-tech text-[11px] font-semibold px-2.5 py-1 rounded-sm bg-[var(--bg)] text-[var(--text-1)] border border-[var(--border)] hover:border-[var(--accent)] no-underline">
                  All Tones Explorer ↗
                </a>
              </div>
              <div class="p-2.5 rounded-sm bg-[var(--surface)] border border-[var(--border)] flex flex-wrap items-center justify-between gap-2 font-mono-tech text-[11px]">
                <span class="text-[var(--text-2)]">Demo: <strong class="text-[var(--accent-text)]">test01</strong> / <strong class="text-[var(--accent-text)]">12345678</strong></span>
                <button type="button" (click)="copyCreds()"
                  class="px-2 py-0.5 rounded-sm border border-[var(--accent)]/40 hover:bg-[var(--accent)] hover:text-[#090F1C] text-[10px] font-bold text-[var(--accent-text)] cursor-pointer">
                  {{ copied ? '✓ COPIED' : 'COPY' }}
                </button>
              </div>
            </div>
            <div class="pt-3 border-t border-[var(--border)] flex justify-end">
              <a href="/storage/design_system/index.html" target="_blank" rel="noopener noreferrer"
                class="h-9 px-4 rounded-sm font-mono-tech text-xs font-bold uppercase tracking-wider bg-[var(--accent)] text-[#090F1C] hover:brightness-110 border border-[var(--accent)] inline-flex items-center gap-2 no-underline">
                <span>OPEN DESIGN CONSOLE</span><span>↗</span>
              </a>
            </div>
          </article>
        </div>

        <!-- 8-PHASE AI AUTOMATION ORCHESTRATOR -->
        <section id="ai-orchestrator" class="mt-12 pt-10 border-t border-[var(--border)]">
          <div class="mb-8">
            <div class="flex items-center gap-3 font-mono-tech text-[11px] font-bold tracking-wider text-[var(--accent-text)] uppercase mb-2 flex-wrap">
              <span class="px-2 py-0.5 rounded bg-[var(--accent)]/10 border border-[var(--accent)]/30">AI AUTOMATION</span>
              <span>8-PHASE AI AUTOMATION ORCHESTRATOR</span>
              <span class="w-8 h-[2px] bg-[var(--accent)]"></span>
            </div>
            <h2 class="font-mono-tech text-2xl sm:text-3xl text-[var(--text-1)] font-bold mb-2 tracking-tight">
              An 8-Phase Orchestration System From Discovery to Self-Healing
            </h2>
            <p class="font-mono-tech text-xs sm:text-sm text-[var(--accent-text)] font-semibold">
              Claude Code · ChatGPT · Gemini · MCP &amp; Skills · 8-Phase Lifecycle · Autonomous Self-Healing
            </p>
          </div>

          <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <!-- Left Column (5 Cols): Core Competencies -->
            <div class="lg:col-span-5 p-6 rounded-md border border-[var(--border)] bg-[var(--surface)] flex flex-col justify-between shadow-xs">
              <div class="space-y-6">
                <div>
                  <div class="flex items-center justify-between mb-2.5">
                    <span class="font-mono-tech text-[11px] font-bold text-[var(--accent-text)] uppercase tracking-wider">
                      AI Models &amp; Coding Agents
                    </span>
                    <span class="text-[10px] font-mono-tech text-[var(--text-3)]">MULTI-MODEL</span>
                  </div>
                  <div class="flex flex-wrap gap-1.5">
                    <span class="font-mono-tech text-xs px-2 py-1 rounded bg-[var(--surface-2)] text-[var(--text-1)] border border-[var(--border)] font-medium hover:border-[var(--accent)] transition-colors">Claude Code CLI</span>
                    <span class="font-mono-tech text-xs px-2 py-1 rounded bg-[var(--surface-2)] text-[var(--text-1)] border border-[var(--border)] font-medium hover:border-[var(--accent)] transition-colors">Claude 3.7 Sonnet</span>
                    <span class="font-mono-tech text-xs px-2 py-1 rounded bg-[var(--surface-2)] text-[var(--text-1)] border border-[var(--border)] font-medium hover:border-[var(--accent)] transition-colors">ChatGPT o3-mini</span>
                    <span class="font-mono-tech text-xs px-2 py-1 rounded bg-[var(--surface-2)] text-[var(--text-1)] border border-[var(--border)] font-medium hover:border-[var(--accent)] transition-colors">Gemini 2.0 Pro</span>
                    <span class="font-mono-tech text-xs px-2 py-1 rounded bg-[var(--surface-2)] text-[var(--text-1)] border border-[var(--border)] font-medium hover:border-[var(--accent)] transition-colors">Cursor &amp; Antigravity IDE</span>
                  </div>
                </div>

                <div>
                  <div class="flex items-center justify-between mb-2.5">
                    <span class="font-mono-tech text-[11px] font-bold text-[var(--accent-text)] uppercase tracking-wider">
                      MCP Protocol &amp; Agent Tooling
                    </span>
                    <span class="text-[10px] font-mono-tech text-[var(--text-3)]">MCP STACK</span>
                  </div>
                  <div class="flex flex-wrap gap-1.5">
                    <span class="font-mono-tech text-xs px-2 py-1 rounded bg-[var(--surface-2)] text-[var(--text-1)] border border-[var(--border)] font-medium hover:border-[var(--accent)] transition-colors">Model Context Protocol (MCP)</span>
                    <span class="font-mono-tech text-xs px-2 py-1 rounded bg-[var(--surface-2)] text-[var(--text-1)] border border-[var(--border)] font-medium hover:border-[var(--accent)] transition-colors">Custom MCP Server Dev</span>
                    <span class="font-mono-tech text-xs px-2 py-1 rounded bg-[var(--surface-2)] text-[var(--text-1)] border border-[var(--border)] font-medium hover:border-[var(--accent)] transition-colors">Multi-Agent Orchestration</span>
                    <span class="font-mono-tech text-xs px-2 py-1 rounded bg-[var(--surface-2)] text-[var(--text-1)] border border-[var(--border)] font-medium hover:border-[var(--accent)] transition-colors">Subagent Swarm Dispatch</span>
                    <span class="font-mono-tech text-xs px-2 py-1 rounded bg-[var(--surface-2)] text-[var(--text-1)] border border-[var(--border)] font-medium hover:border-[var(--accent)] transition-colors">Context &amp; Prompt Specs</span>
                  </div>
                </div>

                <div>
                  <div class="flex items-center justify-between mb-2.5">
                    <span class="font-mono-tech text-[11px] font-bold text-[var(--accent-text)] uppercase tracking-wider">
                      Autonomous Lifecycle &amp; Self-Healing
                    </span>
                    <span class="text-[10px] font-mono-tech text-[var(--text-3)]">8-PHASE LOOP</span>
                  </div>
                  <div class="flex flex-wrap gap-1.5">
                    <span class="font-mono-tech text-xs px-2 py-1 rounded bg-[var(--surface-2)] text-[var(--text-1)] border border-[var(--border)] font-medium hover:border-[var(--accent)] transition-colors">8-Phase End-to-End Pipeline</span>
                    <span class="font-mono-tech text-xs px-2 py-1 rounded bg-[var(--surface-2)] text-[var(--text-1)] border border-[var(--border)] font-medium hover:border-[var(--accent)] transition-colors">Automated TDD &amp; xUnit Tests</span>
                    <span class="font-mono-tech text-xs px-2 py-1 rounded bg-[var(--surface-2)] text-[var(--text-1)] border border-[var(--border)] font-medium hover:border-[var(--accent)] transition-colors">DevSecOps SAST &amp; Trivy Scan</span>
                    <span class="font-mono-tech text-xs px-2 py-1 rounded bg-[var(--surface-2)] text-[var(--text-1)] border border-[var(--border)] font-medium hover:border-[var(--accent)] transition-colors">Zero-Downtime Deployment</span>
                    <span class="font-mono-tech text-xs px-2 py-1 rounded bg-[var(--surface-2)] text-[var(--text-1)] border border-[var(--border)] font-medium hover:border-[var(--accent)] transition-colors">Autonomous Self-Healing Loop</span>
                  </div>
                </div>
              </div>

              <div class="mt-6 pt-4 border-t border-[var(--border)] font-mono-tech text-xs text-[var(--text-3)] flex flex-wrap items-center justify-between gap-2">
                <span class="flex items-center gap-1.5">
                  <span class="w-2 h-2 rounded-full bg-[var(--accent)] animate-pulse"></span>
                  AUTONOMY: <strong class="text-[var(--text-1)]">8-PHASE CLOSED LOOP</strong>
                </span>
                <span>MTTR: <strong class="text-[var(--accent-text)]">&lt; 4s AUTO-FIX</strong></span>
              </div>
            </div>

            <!-- Right Column (7 Cols): SVG Pipeline + Telemetry Console -->
            <div class="lg:col-span-7 orch-terminal rounded-md border border-[var(--border)] bg-[#0e1116] p-5 font-mono-tech text-xs text-[#F5F5F5] flex flex-col justify-between shadow-lg">
              <div>
                <div class="orch-panel p-2.5 rounded bg-[#101318] border border-[#262c36] mb-3">
                  <div class="orch-divider flex items-center justify-between pb-2 mb-2 border-b border-[#1e232d] text-[10px]">
                    <div class="flex items-center gap-2">
                      <span class="w-2 h-2 rounded-full bg-[var(--accent)] animate-pulse"></span>
                      <span class="orch-title-text font-bold text-[#F5F5F5]">AI ENGINEERING ORCHESTRATION LAYER</span>
                    </div>
                    <span class="text-[var(--accent-text)] font-semibold">08/08 PHASES ACTIVE</span>
                  </div>

                  <div class="flex items-center justify-around flex-wrap gap-2 text-center text-[10px] py-0.5">
                    <span class="orch-eng-chip px-2 py-0.5 rounded bg-[#161a22] border border-[#2d3440] font-bold text-[#7DD3FC]">CLAUDE CODE CLI</span>
                    <span class="text-[#777]">&bull;</span>
                    <span class="orch-eng-chip px-2 py-0.5 rounded bg-[#161a22] border border-[#2d3440] font-bold text-[#38bdf8]">CHATGPT o3-MINI</span>
                    <span class="text-[#777]">&bull;</span>
                    <span class="orch-eng-chip px-2 py-0.5 rounded bg-[#161a22] border border-[#2d3440] font-bold text-[#F59E0B]">GEMINI 2.0 PRO</span>
                  </div>

                  <div class="text-center text-[9px] text-[#777] mt-1.5 flex items-center justify-center gap-2">
                    <span>═══════</span>
                    <span>MCP PROTOCOL &amp; SUBAGENTS DISPATCH</span>
                    <span>═══════</span>
                  </div>
                </div>

                <div class="orch-canvas p-3 rounded bg-[#0b0e12] border border-[#222832] mb-3">
                  <div class="orch-divider flex items-center justify-between text-[10px] text-[#777] mb-2 pb-1 border-b border-[#181d26]">
                    <span class="text-[#38bdf8] font-bold">8-PHASE AUTOMATED ENGINEERING PIPELINE</span>
                    <button
                      type="button"
                      (click)="toggleAiSimulation()"
                      [class.bg-[var(--accent)]]="isAiSimulating"
                      [style.color]="isAiSimulating ? (sessionService.currentTheme() === 'light' ? '#FFFFFF' : '#090F1C') : ''"
                      class="px-2 py-0.5 text-[9px] rounded border border-[var(--accent)] font-bold text-[var(--accent-text)] hover:bg-[var(--accent)] transition-all cursor-pointer flex items-center gap-1"
                    >
                      <span *ngIf="!isAiSimulating">▶ AUTO SIMULATION</span>
                      <span *ngIf="isAiSimulating">⏸ PAUSE</span>
                    </button>
                  </div>

                  <svg viewBox="0 0 680 175" class="w-full h-auto select-none overflow-visible">
                    <defs>
                      <filter id="aiPulseGlow" x="-20%" y="-20%" width="140%" height="140%">
                        <feGaussianBlur stdDeviation="2.5" result="blur" />
                        <feComposite in="SourceGraphic" in2="blur" operator="over" />
                      </filter>
                    </defs>

                    <line x1="135" y1="36" x2="185" y2="36" stroke="#222834" stroke-width="2" class="orch-idle-cable" />
                    <line x1="135" y1="36" x2="185" y2="36" stroke="#38bdf8" stroke-width="2" class="ai-cable-flow" />
                    <line x1="305" y1="36" x2="355" y2="36" stroke="#222834" stroke-width="2" class="orch-idle-cable" />
                    <line x1="305" y1="36" x2="355" y2="36" stroke="var(--accent)" stroke-width="2" class="ai-cable-flow" filter="url(#aiPulseGlow)" />
                    <line x1="475" y1="36" x2="525" y2="36" stroke="#222834" stroke-width="2" class="orch-idle-cable" />
                    <line x1="475" y1="36" x2="525" y2="36" stroke="#F59E0B" stroke-width="2" class="ai-cable-flow" />

                    <path d="M 585 58 Q 500 84 415 58" fill="none" stroke="#A855F7" stroke-width="1.5" stroke-dasharray="3 4" class="ai-cable-flow-reverse" />
                    <text x="500" y="80" fill="#A855F7" font-size="7" text-anchor="middle" font-family="'IBM Plex Mono', monospace">QA Fix Loop ↺</text>

                    <path d="M 645 36 Q 675 36 675 78 T 645 118 L 135 118" fill="none" stroke="#222834" stroke-width="2" class="orch-idle-cable" />
                    <path d="M 645 36 Q 675 36 675 78 T 645 118 L 135 118" fill="none" stroke="#38bdf8" stroke-width="2" class="ai-cable-flow" />

                    <line x1="135" y1="118" x2="185" y2="118" stroke="#222834" stroke-width="2" class="orch-idle-cable" />
                    <line x1="135" y1="118" x2="185" y2="118" stroke="#38bdf8" stroke-width="2" class="ai-cable-flow" />
                    <line x1="305" y1="118" x2="355" y2="118" stroke="#222834" stroke-width="2" class="orch-idle-cable" />
                    <line x1="305" y1="118" x2="355" y2="118" stroke="#38BDF8" stroke-width="2" class="ai-cable-flow" />
                    <line x1="475" y1="118" x2="525" y2="118" stroke="#222834" stroke-width="2" class="orch-idle-cable" />
                    <line x1="475" y1="118" x2="525" y2="118" stroke="var(--accent)" stroke-width="2" class="ai-cable-flow" filter="url(#aiPulseGlow)" />

                    <path d="M 585 138 Q 500 172 415 138" fill="none" stroke="#38BDF8" stroke-width="2" stroke-dasharray="4 4" class="ai-cable-flow-reverse" filter="url(#aiPulseGlow)" />
                    <text x="500" y="165" fill="#38BDF8" font-size="8" font-weight="bold" text-anchor="middle" font-family="'IBM Plex Mono', monospace">Autonomous Self-Healing Loop ↺</text>

                    <g class="ai-stage-node" (click)="selectAiStep(1)" [class.active-node]="currentAiStep === 1">
                      <rect x="15" y="18" width="120" height="38" rx="4" [attr.fill]="currentAiStep === 1 ? '#10222e' : '#12161d'" [attr.stroke]="currentAiStep === 1 ? '#38bdf8' : '#262d38'" stroke-width="1.5" />
                      <circle cx="28" cy="37" r="3" fill="#38bdf8" />
                      <circle cx="28" cy="37" r="6" fill="#38bdf8" opacity="0.3" class="animate-ping" *ngIf="currentAiStep === 1" />
                      <text x="38" y="32" fill="#FFF" font-size="8.5" font-weight="bold" font-family="'IBM Plex Mono', monospace">01. DISCOVER</text>
                      <text x="38" y="44" fill="#38bdf8" font-size="7.5" font-family="'IBM Plex Mono', monospace">Researcher · Gemini</text>
                    </g>

                    <g class="ai-stage-node" (click)="selectAiStep(2)" [class.active-node]="currentAiStep === 2">
                      <rect x="185" y="18" width="120" height="38" rx="4" [attr.fill]="currentAiStep === 2 ? '#10222e' : '#12161d'" [attr.stroke]="currentAiStep === 2 ? 'var(--accent)' : '#262d38'" stroke-width="1.5" />
                      <circle cx="198" cy="37" r="3" fill="var(--accent)" />
                      <circle cx="198" cy="37" r="6" fill="var(--accent)" opacity="0.3" class="animate-ping" *ngIf="currentAiStep === 2" />
                      <text x="208" y="32" fill="#FFF" font-size="8.5" font-weight="bold" font-family="'IBM Plex Mono', monospace">02. ARCHITECT</text>
                      <text x="208" y="44" fill="var(--accent)" font-size="7.5" font-family="'IBM Plex Mono', monospace">Claude 3.7 · Specs</text>
                    </g>

                    <g class="ai-stage-node" (click)="selectAiStep(3)" [class.active-node]="currentAiStep === 3">
                      <rect x="355" y="18" width="120" height="38" rx="4" [attr.fill]="currentAiStep === 3 ? '#2b1f0d' : '#12161d'" [attr.stroke]="currentAiStep === 3 ? '#F59E0B' : '#262d38'" stroke-width="1.5" />
                      <circle cx="368" cy="37" r="3" fill="#F59E0B" />
                      <circle cx="368" cy="37" r="6" fill="#F59E0B" opacity="0.3" class="animate-ping" *ngIf="currentAiStep === 3" />
                      <text x="378" y="32" fill="#FFF" font-size="8.5" font-weight="bold" font-family="'IBM Plex Mono', monospace">03. IMPLEMENT</text>
                      <text x="378" y="44" fill="#F59E0B" font-size="7.5" font-family="'IBM Plex Mono', monospace">Claude Code · MCP</text>
                    </g>

                    <g class="ai-stage-node" (click)="selectAiStep(4)" [class.active-node]="currentAiStep === 4">
                      <rect x="525" y="18" width="120" height="38" rx="4" [attr.fill]="currentAiStep === 4 ? '#25132d' : '#12161d'" [attr.stroke]="currentAiStep === 4 ? '#A855F7' : '#262d38'" stroke-width="1.5" />
                      <circle cx="538" cy="37" r="3" fill="#A855F7" />
                      <circle cx="538" cy="37" r="6" fill="#A855F7" opacity="0.3" class="animate-ping" *ngIf="currentAiStep === 4" />
                      <text x="548" y="32" fill="#FFF" font-size="8.5" font-weight="bold" font-family="'IBM Plex Mono', monospace">04. VERIFY</text>
                      <text x="548" y="44" fill="#A855F7" font-size="7.5" font-family="'IBM Plex Mono', monospace">QA · xUnit · Tests</text>
                    </g>

                    <g class="ai-stage-node" (click)="selectAiStep(5)" [class.active-node]="currentAiStep === 5">
                      <rect x="15" y="100" width="120" height="38" rx="4" [attr.fill]="currentAiStep === 5 ? '#10222e' : '#12161d'" [attr.stroke]="currentAiStep === 5 ? '#38bdf8' : '#262d38'" stroke-width="1.5" />
                      <circle cx="28" cy="119" r="3" fill="#38bdf8" />
                      <circle cx="28" cy="119" r="6" fill="#38bdf8" opacity="0.3" class="animate-ping" *ngIf="currentAiStep === 5" />
                      <text x="38" y="114" fill="#FFF" font-size="8.5" font-weight="bold" font-family="'IBM Plex Mono', monospace">05. BUILD</text>
                      <text x="38" y="126" fill="#38bdf8" font-size="7.5" font-family="'IBM Plex Mono', monospace">Jenkins CI · Docker</text>
                    </g>

                    <g class="ai-stage-node" (click)="selectAiStep(6)" [class.active-node]="currentAiStep === 6">
                      <rect x="185" y="100" width="120" height="38" rx="4" [attr.fill]="currentAiStep === 6 ? '#10222e' : '#12161d'" [attr.stroke]="currentAiStep === 6 ? '#38BDF8' : '#262d38'" stroke-width="1.5" />
                      <circle cx="198" cy="119" r="3" fill="#38BDF8" />
                      <circle cx="198" cy="119" r="6" fill="#38BDF8" opacity="0.3" class="animate-ping" *ngIf="currentAiStep === 6" />
                      <text x="208" y="114" fill="#FFF" font-size="8.5" font-weight="bold" font-family="'IBM Plex Mono', monospace">06. SECURITY</text>
                      <text x="208" y="126" fill="#38BDF8" font-size="7.5" font-family="'IBM Plex Mono', monospace">SAST · Trivy · Audit</text>
                    </g>

                    <g class="ai-stage-node" (click)="selectAiStep(7)" [class.active-node]="currentAiStep === 7">
                      <rect x="355" y="100" width="120" height="38" rx="4" [attr.fill]="currentAiStep === 7 ? '#10222e' : '#12161d'" [attr.stroke]="currentAiStep === 7 ? 'var(--accent)' : '#262d38'" stroke-width="1.5" />
                      <circle cx="368" cy="119" r="3" fill="var(--accent)" />
                      <circle cx="368" cy="119" r="6" fill="var(--accent)" opacity="0.3" class="animate-ping" *ngIf="currentAiStep === 7" />
                      <text x="378" y="114" fill="#FFF" font-size="8.5" font-weight="bold" font-family="'IBM Plex Mono', monospace">07. DEPLOY</text>
                      <text x="378" y="126" fill="var(--accent)" font-size="7.5" font-family="'IBM Plex Mono', monospace">Azure AKS · Cisco</text>
                    </g>

                    <g class="ai-stage-node" (click)="selectAiStep(8)" [class.active-node]="currentAiStep === 8">
                      <rect x="525" y="100" width="120" height="38" rx="4" [attr.fill]="currentAiStep === 8 ? '#10222e' : '#12161d'" [attr.stroke]="currentAiStep === 8 ? '#38BDF8' : '#262d38'" stroke-width="1.5" />
                      <circle cx="538" cy="119" r="3" fill="#38BDF8" />
                      <circle cx="538" cy="119" r="6" fill="#38BDF8" opacity="0.3" class="animate-ping" *ngIf="currentAiStep === 8" />
                      <text x="548" y="114" fill="#FFF" font-size="8.5" font-weight="bold" font-family="'IBM Plex Mono', monospace">08. OPERATE</text>
                      <text x="548" y="126" fill="#38BDF8" font-size="7.5" font-family="'IBM Plex Mono', monospace">Grafana · Self-Heal</text>
                    </g>
                  </svg>
                </div>

                <div class="orch-console p-3.5 rounded bg-[#11141a] border border-[#262c38]">
                  <div class="orch-divider flex items-center justify-between pb-2 mb-3 border-b border-[#202530] flex-wrap gap-1.5">
                    <div class="flex items-center gap-1 flex-wrap">
                      <button
                        type="button"
                        *ngFor="let s of aiSteps; trackBy: trackByStep"
                        (click)="selectAiStep(s.step)"
                        [class.active-pill]="currentAiStep === s.step"
                        class="step-pill px-2 py-0.5 text-[9.5px] rounded border border-[#2d3442] hover:border-[var(--accent)] transition-all cursor-pointer"
                        [style.background]="currentAiStep === s.step ? 'var(--accent)' : 'transparent'"
                        [style.color]="currentAiStep === s.step ? '#090F1C' : '#888'"
                        [style.fontWeight]="currentAiStep === s.step ? 'bold' : 'normal'"
                      >
                        0{{ s.step }} {{ s.shortName }}
                      </button>
                    </div>

                    <span
                      class="text-[10px] font-bold px-2 py-0.5 rounded border"
                      [style.color]="currentStepData.statusColor"
                      [style.borderColor]="currentStepData.statusColor + '40'"
                      [style.background]="currentStepData.statusColor + '15'"
                    >
                      ● {{ currentStepData.statusBadge }}
                    </span>
                  </div>

                  <div class="mb-2.5">
                    <div class="orch-title-text text-[#F5F5F5] font-bold text-xs">
                      {{ currentStepData.title }}
                    </div>
                    <div class="text-[10px] text-[var(--accent-text)] font-semibold mt-0.5">
                      Lead Engine: {{ currentStepData.leadAi }} · ({{ currentStepData.role }})
                    </div>
                    <div class="orch-muted-text text-[11px] text-[#A0A0A0] mt-1 leading-relaxed">
                      {{ currentStepData.description }}
                    </div>
                  </div>

                  <div class="space-y-2 overflow-x-auto max-h-[190px] pr-1">
                    <div
                      *ngFor="let log of currentStepData.logs; trackBy: trackByLog"
                      class="p-2 rounded dialogue-card border-l-2"
                      [style.borderLeftColor]="log.badgeColor"
                    >
                      <div class="flex items-center justify-between mb-1">
                        <span class="font-bold text-[10px]" [style.color]="log.badgeColor">[{{ log.sender }}]</span>
                        <span class="text-[9px] text-[#777]">{{ log.senderRole }}</span>
                      </div>
                      <div class="dialogue-body text-[11px] text-[#DDD] leading-relaxed select-text">
                        {{ log.text }}
                      </div>
                      <div *ngIf="log.codeSnippet" class="dialogue-code mt-1.5 p-1.5 rounded bg-[#080a0d] border border-[#222] text-[10px] text-[#7DD3FC] font-mono-tech select-all">
                        {{ log.codeSnippet }}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div class="orch-divider pt-3 mt-3 border-t border-[#26292e] flex items-center justify-between flex-wrap gap-2 text-[10px] text-[#777]">
                <span>PIPELINE: <span class="orch-title-text text-[#DDD]">Autonomous Multi-Agent Collaboration Engine</span></span>
                <span class="text-[#7DD3FC] font-semibold">● MCP PROTOCOL ACTIVE</span>
              </div>
            </div>
          </div>
        </section>

        <!-- GRAND UNIFIED CONVERGENCE ECOSYSTEM -->
        <section id="convergence-ecosystem" class="mt-12 pt-10 border-t border-[var(--border)]">
          <div class="p-6 sm:p-10 rounded-xl border border-[var(--border)] bg-[var(--surface-2)] shadow-lg">
            <div class="border-b border-[var(--border)] pb-6 mb-8">
              <div class="mb-3">
                <div class="font-mono-tech text-[11px] font-bold text-[var(--accent-text)] uppercase tracking-wider mb-1.5 flex items-center gap-2">
                  <span class="inline-block w-2 h-2 rounded-full bg-[var(--accent)] animate-ping"></span>
                  // GRAND UNIFIED ENTERPRISE BLUEPRINT
                </div>
                <h2 class="font-mono-tech text-xl sm:text-2xl lg:text-[26px] font-bold text-[var(--text-1)] tracking-tight">
                  Grand Unified Convergence Ecosystem (4 Domains + AI Layer)
                </h2>
              </div>

              <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mt-2">
                <p class="text-[var(--text-2)] text-xs sm:text-sm max-w-2xl leading-relaxed">
                  Not merely fragmented skills — but a coherent, resonant integration between Systems Infrastructure (01), Enterprise Networking &amp; Security (02), Cloud &amp; DevOps (03), and Backend CQRS Microservices (04), amplified 10x by the AI Orchestrator Brain.
                </p>

                <div class="flex flex-wrap gap-1.5 font-mono-tech text-[10px] shrink-0 self-start lg:self-center">
                  <button type="button" (click)="selectConvergenceTab('all')"
                    [class.bg-[var(--accent)]]="selectedConvergenceTab === 'all'"
                    [style.color]="selectedConvergenceTab === 'all' ? (sessionService.currentTheme() === 'light' ? '#FFFFFF' : '#090F1C') : ''"
                    [class.font-bold]="selectedConvergenceTab === 'all'"
                    [class.bg-[var(--surface)]]="selectedConvergenceTab !== 'all'"
                    [class.text-[var(--text-2)]]="selectedConvergenceTab !== 'all'"
                    class="px-2.5 py-1.5 rounded border border-[var(--border)] transition-all hover:border-[var(--accent)] cursor-pointer">
                    ● ALL CONVERGENCE
                  </button>
                  <button type="button" (click)="selectConvergenceTab('01')"
                    [class.bg-[#7DD3FC]]="selectedConvergenceTab === '01'"
                    [class.text-[#090F1C]]="selectedConvergenceTab === '01'"
                    [class.font-bold]="selectedConvergenceTab === '01'"
                    [class.bg-[var(--surface)]]="selectedConvergenceTab !== '01'"
                    [class.text-[var(--text-2)]]="selectedConvergenceTab !== '01'"
                    class="px-2.5 py-1.5 rounded border border-[var(--border)] transition-all hover:border-[#7DD3FC] cursor-pointer">
                    01 INFRA
                  </button>
                  <button type="button" (click)="selectConvergenceTab('02')"
                    [class.bg-[#38BDF8]]="selectedConvergenceTab === '02'"
                    [class.text-[#090F1C]]="selectedConvergenceTab === '02'"
                    [class.font-bold]="selectedConvergenceTab === '02'"
                    [class.bg-[var(--surface)]]="selectedConvergenceTab !== '02'"
                    [class.text-[var(--text-2)]]="selectedConvergenceTab !== '02'"
                    class="px-2.5 py-1.5 rounded border border-[var(--border)] transition-all hover:border-[#38BDF8] cursor-pointer">
                    02 NETWORK
                  </button>
                  <button type="button" (click)="selectConvergenceTab('03')"
                    [class.bg-[#F59E0B]]="selectedConvergenceTab === '03'"
                    [class.text-[#090F1C]]="selectedConvergenceTab === '03'"
                    [class.font-bold]="selectedConvergenceTab === '03'"
                    [class.bg-[var(--surface)]]="selectedConvergenceTab !== '03'"
                    [class.text-[var(--text-2)]]="selectedConvergenceTab !== '03'"
                    class="px-2.5 py-1.5 rounded border border-[var(--border)] transition-all hover:border-[#F59E0B] cursor-pointer">
                    03 DEVOPS
                  </button>
                  <button type="button" (click)="selectConvergenceTab('04')"
                    [class.bg-[#A855F7]]="selectedConvergenceTab === '04'"
                    [class.text-[#090F1C]]="selectedConvergenceTab === '04'"
                    [class.font-bold]="selectedConvergenceTab === '04'"
                    [class.bg-[var(--surface)]]="selectedConvergenceTab !== '04'"
                    [class.text-[var(--text-2)]]="selectedConvergenceTab !== '04'"
                    class="px-2.5 py-1.5 rounded border border-[var(--border)] transition-all hover:border-[#A855F7] cursor-pointer">
                    04 BACKEND
                  </button>
                  <button type="button" (click)="selectConvergenceTab('ai')"
                    [class.bg-[var(--accent)]]="selectedConvergenceTab === 'ai'"
                    [style.color]="selectedConvergenceTab === 'ai' ? (sessionService.currentTheme() === 'light' ? '#FFFFFF' : '#090F1C') : ''"
                    [class.font-bold]="selectedConvergenceTab === 'ai'"
                    [class.bg-[var(--surface)]]="selectedConvergenceTab !== 'ai'"
                    [class.text-[var(--text-2)]]="selectedConvergenceTab !== 'ai'"
                    class="px-2.5 py-1.5 rounded border border-[var(--border)] transition-all hover:border-[var(--accent)] cursor-pointer">
                    ✦ AI LAYER
                  </button>
                </div>
              </div>
            </div>

            <!-- Interactive Star & Neural Mesh SVG -->
            <div class="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3 sm:p-5 overflow-x-auto select-none shadow-inner mb-8">
              <div class="min-w-[720px] max-w-[960px] mx-auto">
                <svg viewBox="0 0 760 370" class="w-full h-auto overflow-visible font-mono-tech">
                  <defs>
                    <radialGradient id="aiHubGlow" cx="50%" cy="50%" r="50%">
                      <stop offset="0%" stop-color="#7DD3FC" stop-opacity="0.35" />
                      <stop offset="60%" stop-color="#7DD3FC" stop-opacity="0.08" />
                      <stop offset="100%" stop-color="#7DD3FC" stop-opacity="0" />
                    </radialGradient>
                    <linearGradient id="cableGrad01to02" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stop-color="#7DD3FC" />
                      <stop offset="100%" stop-color="#38BDF8" />
                    </linearGradient>
                    <linearGradient id="cableGrad03to04" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stop-color="#F59E0B" />
                      <stop offset="100%" stop-color="#A855F7" />
                    </linearGradient>
                  </defs>

                  <g opacity="0.12" stroke="currentColor" stroke-dasharray="2 6">
                    <line x1="20" y1="185" x2="740" y2="185" />
                    <line x1="380" y1="20" x2="380" y2="350" />
                    <circle cx="380" cy="185" r="140" fill="none" />
                  </g>

                  <path d="M 145 115 L 145 255" fill="none" stroke="url(#cableGrad01to02)" stroke-width="2.5" class="convergence-cable-flow" />
                  <text x="155" y="185" fill="#888" font-size="9" font-weight="bold">LACP 802.3ad · 20Gbps</text>

                  <path d="M 615 115 L 615 255" fill="none" stroke="url(#cableGrad03to04)" stroke-width="2.5" class="convergence-cable-flow" />
                  <text x="500" y="185" fill="#888" font-size="9" font-weight="bold" text-anchor="end">AKS Deployment · OCI Images</text>

                  <path d="M 260 70 L 500 70" fill="none" stroke="#7DD3FC" stroke-width="1.8" stroke-opacity="0.6" class="convergence-cable-cross" />
                  <text x="380" y="62" fill="#7DD3FC" font-size="9" font-weight="bold" text-anchor="middle">Entra ID Sync · Hybrid Runners</text>

                  <path d="M 260 300 L 500 300" fill="none" stroke="#38BDF8" stroke-width="1.8" stroke-opacity="0.6" class="convergence-cable-cross" />
                  <text x="380" y="318" fill="#38BDF8" font-size="9" font-weight="bold" text-anchor="middle">FortiGate WAF · TLS 1.3 · Rate Limit</text>

                  <line x1="380" y1="185" x2="260" y2="85" stroke="#7DD3FC" stroke-width="2" class="convergence-cable-flow" />
                  <line x1="380" y1="185" x2="260" y2="285" stroke="#38BDF8" stroke-width="2" class="convergence-cable-flow" />
                  <line x1="380" y1="185" x2="500" y2="85" stroke="#F59E0B" stroke-width="2" class="convergence-cable-flow" />
                  <line x1="380" y1="185" x2="500" y2="285" stroke="#A855F7" stroke-width="2" class="convergence-cable-flow" />

                  <g class="convergence-radar-sweep" opacity="0.35">
                    <line x1="380" y1="185" x2="380" y2="45" stroke="#7DD3FC" stroke-width="2" />
                  </g>

                  <circle cx="380" cy="185" r="70" fill="url(#aiHubGlow)" />
                  <circle cx="380" cy="185" r="36" fill="none" stroke="#7DD3FC" stroke-width="1.5" class="convergence-core-ripple" />

                  <g class="pillar-node" [class.active-pillar]="selectedConvergenceTab === 'ai'" (click)="selectConvergenceTab('ai')">
                    <circle cx="380" cy="185" r="42" fill="#14181F" stroke="#7DD3FC" stroke-width="2.5" />
                    <circle cx="380" cy="185" r="35" fill="#1B222C" stroke="rgba(56, 189, 248, 0.4)" stroke-width="1" />
                    <text x="380" y="177" fill="#7DD3FC" font-size="10" font-weight="900" text-anchor="middle" letter-spacing="1">AI ORCHESTRATOR</text>
                    <text x="380" y="191" fill="#FFF" font-size="8.5" font-weight="bold" text-anchor="middle">MCP NEURAL CORE</text>
                    <text x="380" y="202" fill="#888" font-size="7.5" text-anchor="middle">Claude · ChatGPT · Gemini</text>
                  </g>

                  <g class="pillar-node" [class.active-pillar]="selectedConvergenceTab === '01'" (click)="selectConvergenceTab('01')">
                    <rect x="30" y="25" width="230" height="90" rx="8" fill="#14181F"
                      [attr.stroke]="selectedConvergenceTab === '01' ? '#7DD3FC' : 'rgba(56, 189, 248, 0.4)'"
                      [attr.stroke-width]="selectedConvergenceTab === '01' ? '2.5' : '1.5'" />
                    <rect x="42" y="37" width="24" height="14" rx="3" fill="rgba(56, 189, 248, 0.2)" />
                    <text x="54" y="48" fill="#7DD3FC" font-size="9" font-weight="bold" text-anchor="middle">01</text>
                    <text x="74" y="48" fill="#FFFFFF" font-size="11" font-weight="bold">SYSTEMS &amp; SERVERS</text>
                    <text x="42" y="68" fill="#7DD3FC" font-size="8.5" font-weight="bold">Windows Server · Linux · Hyper-V</text>
                    <text x="42" y="82" fill="#8E99A8" font-size="8">Active Directory · Veeam · Zabbix</text>
                    <text x="42" y="100" fill="#667080" font-size="8" font-weight="bold">Uptime SLA: 99.98% · RPO &lt; 15m</text>
                  </g>

                  <g class="pillar-node" [class.active-pillar]="selectedConvergenceTab === '02'" (click)="selectConvergenceTab('02')">
                    <rect x="30" y="255" width="230" height="90" rx="8" fill="#14181F"
                      [attr.stroke]="selectedConvergenceTab === '02' ? '#38BDF8' : 'rgba(56, 189, 248, 0.4)'"
                      [attr.stroke-width]="selectedConvergenceTab === '02' ? '2.5' : '1.5'" />
                    <rect x="42" y="267" width="24" height="14" rx="3" fill="rgba(56, 189, 248, 0.2)" />
                    <text x="54" y="278" fill="#38BDF8" font-size="9" font-weight="bold" text-anchor="middle">02</text>
                    <text x="74" y="278" fill="#FFFFFF" font-size="11" font-weight="bold">ENTERPRISE NETWORK</text>
                    <text x="42" y="298" fill="#38BDF8" font-size="8.5" font-weight="bold">Cisco L3 · FortiGate · UniFi SDN</text>
                    <text x="42" y="312" fill="#8E99A8" font-size="8">VLAN Trunks · OSPF · IPsec · 802.1X</text>
                    <text x="42" y="330" fill="#667080" font-size="8" font-weight="bold">Core Bandwidth: 20Gbps · Zero-Trust</text>
                  </g>

                  <g class="pillar-node" [class.active-pillar]="selectedConvergenceTab === '03'" (click)="selectConvergenceTab('03')">
                    <rect x="500" y="25" width="230" height="90" rx="8" fill="#14181F"
                      [attr.stroke]="selectedConvergenceTab === '03' ? '#F59E0B' : 'rgba(245, 158, 11, 0.4)'"
                      [attr.stroke-width]="selectedConvergenceTab === '03' ? '2.5' : '1.5'" />
                    <rect x="512" y="37" width="24" height="14" rx="3" fill="rgba(245, 158, 11, 0.2)" />
                    <text x="524" y="48" fill="#F59E0B" font-size="9" font-weight="bold" text-anchor="middle">03</text>
                    <text x="544" y="48" fill="#FFFFFF" font-size="11" font-weight="bold">CLOUD &amp; DEVOPS</text>
                    <text x="512" y="68" fill="#F59E0B" font-size="8.5" font-weight="bold">Azure AKS · Docker · Helm</text>
                    <text x="512" y="82" fill="#8E99A8" font-size="8">Jenkins · GitHub Actions · Terraform</text>
                    <text x="512" y="100" fill="#667080" font-size="8" font-weight="bold">Lead Time: &lt; 4m · 100% CI Scan</text>
                  </g>

                  <g class="pillar-node" [class.active-pillar]="selectedConvergenceTab === '04'" (click)="selectConvergenceTab('04')">
                    <rect x="500" y="255" width="230" height="90" rx="8" fill="#14181F"
                      [attr.stroke]="selectedConvergenceTab === '04' ? '#A855F7' : 'rgba(168, 85, 247, 0.4)'"
                      [attr.stroke-width]="selectedConvergenceTab === '04' ? '2.5' : '1.5'" />
                    <rect x="512" y="267" width="24" height="14" rx="3" fill="rgba(168, 85, 247, 0.2)" />
                    <text x="524" y="278" fill="#A855F7" font-size="9" font-weight="bold" text-anchor="middle">04</text>
                    <text x="544" y="278" fill="#FFFFFF" font-size="11" font-weight="bold">BACKEND &amp; CQRS</text>
                    <text x="512" y="298" fill="#A855F7" font-size="8.5" font-weight="bold">ASP.NET Core 8 · Clean Arch · CQRS</text>
                    <text x="512" y="312" fill="#8E99A8" font-size="8">RabbitMQ Bus · PostgreSQL · Redis</text>
                    <text x="512" y="330" fill="#667080" font-size="8" font-weight="bold">10k+ RPS · P99 &lt; 35ms · Outbox</text>
                  </g>
                </svg>
              </div>

              <div class="flex flex-wrap items-center justify-between text-[11px] font-mono-tech text-[var(--text-3)] pt-2 border-t border-[var(--border)] px-2 gap-2">
                <div class="flex flex-wrap items-center gap-4">
                  <span class="flex items-center gap-1.5"><span class="w-2.5 h-1 bg-[#7DD3FC] rounded-full inline-block"></span><span>Infra &amp; Systems Bus</span></span>
                  <span class="flex items-center gap-1.5"><span class="w-2.5 h-1 bg-[#38BDF8] rounded-full inline-block"></span><span>Network &amp; Security Bus</span></span>
                  <span class="flex items-center gap-1.5"><span class="w-2.5 h-1 bg-[#F59E0B] rounded-full inline-block"></span><span>Cloud Delivery Pipeline</span></span>
                  <span class="flex items-center gap-1.5"><span class="w-2.5 h-1 bg-[#A855F7] rounded-full inline-block"></span><span>Distributed Event Bus</span></span>
                </div>
                <div class="text-[var(--accent-text)] font-semibold">● REAL-TIME SYNAPSE PROTOCOL ACTIVE</div>
              </div>
            </div>

            <!-- Deep Dive Domain Inspection Card -->
            <div *ngIf="selectedDomainData" class="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6 mb-8 transition-all">
              <div class="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[var(--border)] pb-4 mb-5">
                <div class="flex items-center gap-3">
                  <span class="px-3 py-1 rounded font-mono-tech text-xs font-bold" [style.backgroundColor]="selectedDomainData.accentColor" style="color: #090F1C;">
                    {{ selectedDomainData.num }}
                  </span>
                  <div>
                    <h4 class="font-mono-tech text-lg sm:text-xl font-bold text-[var(--text-1)]">{{ selectedDomainData.title }}</h4>
                    <div class="text-xs text-[var(--accent-text)] font-mono-tech font-semibold">
                      // {{ selectedDomainData.categoryBadge }} · {{ selectedDomainData.headline }}
                    </div>
                  </div>
                </div>
                <button type="button" (click)="selectConvergenceTab('all')"
                  class="text-xs font-mono-tech text-[var(--text-3)] hover:text-[var(--text-1)] px-3 py-1.5 rounded border border-[var(--border)] self-start md:self-auto cursor-pointer">
                  ✕ CLOSE DETAIL / BACK TO ALL
                </button>
              </div>

              <div class="grid grid-cols-1 lg:grid-cols-3 gap-5 mb-6">
                <div class="lg:col-span-2 space-y-4">
                  <div>
                    <div class="text-[11px] font-mono-tech text-[var(--text-3)] uppercase font-semibold mb-1">// OPERATIONAL ROLE WITHIN THE ENTERPRISE ECOSYSTEM:</div>
                    <p class="text-xs sm:text-sm text-[var(--text-1)] leading-relaxed">{{ selectedDomainData.operationalRole }}</p>
                  </div>
                  <div>
                    <div class="text-[11px] font-mono-tech text-[var(--text-3)] uppercase font-semibold mb-2">// CORE TECHNOLOGY STACK:</div>
                    <div class="flex flex-wrap gap-2">
                      <span *ngFor="let skill of selectedDomainData.coreSkills; trackBy: trackBySkill"
                        class="px-2.5 py-1 rounded text-xs font-mono-tech border border-[var(--border)] bg-[var(--surface-2)] text-[var(--text-2)]">
                        {{ skill }}
                      </span>
                    </div>
                  </div>
                </div>

                <div class="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-2.5">
                  <div *ngFor="let metric of selectedDomainData.metrics; trackBy: trackByMetric"
                    class="p-3 rounded-lg border border-[var(--border)] bg-[var(--surface-2)]">
                    <div class="text-[10px] font-mono-tech text-[var(--text-3)] uppercase">{{ metric.label }}</div>
                    <div class="text-base sm:text-lg font-mono-tech font-bold text-[var(--accent-text)] mt-0.5">{{ metric.value }}</div>
                    <div class="text-[10px] text-[var(--text-2)] mt-0.5">{{ metric.sub }}</div>
                  </div>
                </div>
              </div>

              <div class="mb-5">
                <div class="text-[11px] font-mono-tech text-[var(--text-3)] uppercase font-semibold mb-3">// CROSS-DOMAIN SYNERGIES WITH OTHER PILLARS:</div>
                <div class="grid grid-cols-1 md:grid-cols-3 gap-3 font-mono-tech text-xs">
                  <div *ngFor="let syn of selectedDomainData.synergies; trackBy: trackBySynergy"
                    class="p-4 rounded-lg border border-[var(--border)] bg-[var(--surface-2)] flex flex-col justify-between">
                    <div>
                      <div class="flex items-center justify-between text-[10px] text-[var(--text-3)] mb-1">
                        <span>LINKED [{{ syn.partnerNum }}]</span>
                        <span class="text-[var(--accent-text)] font-semibold">{{ syn.protocol }}</span>
                      </div>
                      <div class="font-bold text-[var(--text-1)] mb-1.5">{{ syn.title }}</div>
                      <div class="text-[11px] text-[var(--text-2)] leading-relaxed">{{ syn.description }}</div>
                    </div>
                  </div>
                </div>
              </div>

              <div class="p-4 rounded-lg border border-[rgba(56,189,248,0.3)] bg-[rgba(56,189,248,0.06)] flex items-start gap-3">
                <span class="text-xl">⚡</span>
                <div>
                  <div class="font-mono-tech text-xs font-bold text-[var(--accent-text)] uppercase mb-1">
                    AI ORCHESTRATOR SUPERCHARGE: 10X PRODUCTIVITY MULTIPLIER IMPACT
                  </div>
                  <p class="text-xs text-[var(--text-1)] leading-relaxed">{{ selectedDomainData.aiSupercharge }}</p>
                </div>
              </div>
            </div>

            <!-- 4-Domain Synergy Matrix Grid -->
            <div *ngIf="selectedConvergenceTab === 'all'" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
              <div (click)="selectConvergenceTab('01')" class="p-5 rounded-xl border border-[var(--border)] bg-[var(--surface)] hover:border-[#7DD3FC] transition-all cursor-pointer group">
                <div class="flex items-center justify-between mb-3">
                  <span class="px-2 py-0.5 rounded text-[11px] font-mono-tech font-bold bg-[#7DD3FC] text-[#090F1C]">01</span>
                  <span class="text-[10px] font-mono-tech text-[#7DD3FC] font-semibold">FOUNDATION</span>
                </div>
                <h5 class="font-mono-tech text-sm font-bold text-[var(--text-1)] group-hover:text-[#7DD3FC] transition-colors">SYSTEMS &amp; SERVERS</h5>
                <p class="text-xs text-[var(--text-2)] mt-1.5 leading-relaxed">{{ convergenceDomains[0].headline }}</p>
                <div class="mt-4 pt-3 border-t border-[var(--border)] flex items-center justify-between text-[10px] font-mono-tech text-[var(--text-3)]">
                  <span>Uptime SLA: 99.98%</span>
                  <span class="text-[var(--accent-text)] font-semibold">DETAILS →</span>
                </div>
              </div>

              <div (click)="selectConvergenceTab('02')" class="p-5 rounded-xl border border-[var(--border)] bg-[var(--surface)] hover:border-[#38BDF8] transition-all cursor-pointer group">
                <div class="flex items-center justify-between mb-3">
                  <span class="px-2 py-0.5 rounded text-[11px] font-mono-tech font-bold bg-[#38BDF8] text-[#090F1C]">02</span>
                  <span class="text-[10px] font-mono-tech text-[#38BDF8] font-semibold">BACKBONE</span>
                </div>
                <h5 class="font-mono-tech text-sm font-bold text-[var(--text-1)] group-hover:text-[#38BDF8] transition-colors">ENTERPRISE NETWORK</h5>
                <p class="text-xs text-[var(--text-2)] mt-1.5 leading-relaxed">{{ convergenceDomains[1].headline }}</p>
                <div class="mt-4 pt-3 border-t border-[var(--border)] flex items-center justify-between text-[10px] font-mono-tech text-[var(--text-3)]">
                  <span>Capacity: 20Gbps</span>
                  <span class="text-[var(--accent-text)] font-semibold">DETAILS →</span>
                </div>
              </div>

              <div (click)="selectConvergenceTab('03')" class="p-5 rounded-xl border border-[var(--border)] bg-[var(--surface)] hover:border-[#F59E0B] transition-all cursor-pointer group">
                <div class="flex items-center justify-between mb-3">
                  <span class="px-2 py-0.5 rounded text-[11px] font-mono-tech font-bold bg-[#F59E0B] text-[#090F1C]">03</span>
                  <span class="text-[10px] font-mono-tech text-[#F59E0B] font-semibold">CI/CD ENGINE</span>
                </div>
                <h5 class="font-mono-tech text-sm font-bold text-[var(--text-1)] group-hover:text-[#F59E0B] transition-colors">CLOUD &amp; DEVOPS</h5>
                <p class="text-xs text-[var(--text-2)] mt-1.5 leading-relaxed">{{ convergenceDomains[2].headline }}</p>
                <div class="mt-4 pt-3 border-t border-[var(--border)] flex items-center justify-between text-[10px] font-mono-tech text-[var(--text-3)]">
                  <span>Lead Time: {{ convergenceDomains[2].metrics[0].value }}</span>
                  <span class="text-[var(--accent-text)] font-semibold">DETAILS →</span>
                </div>
              </div>

              <div (click)="selectConvergenceTab('04')" class="p-5 rounded-xl border border-[var(--border)] bg-[var(--surface)] hover:border-[#A855F7] transition-all cursor-pointer group">
                <div class="flex items-center justify-between mb-3">
                  <span class="px-2 py-0.5 rounded text-[11px] font-mono-tech font-bold bg-[#A855F7] text-[#090F1C]">04</span>
                  <span class="text-[10px] font-mono-tech text-[#A855F7] font-semibold">APPLICATION</span>
                </div>
                <h5 class="font-mono-tech text-sm font-bold text-[var(--text-1)] group-hover:text-[#A855F7] transition-colors">BACKEND &amp; CQRS</h5>
                <p class="text-xs text-[var(--text-2)] mt-1.5 leading-relaxed">{{ convergenceDomains[3].headline }}</p>
                <div class="mt-4 pt-3 border-t border-[var(--border)] flex items-center justify-between text-[10px] font-mono-tech text-[var(--text-3)]">
                  <span>Throughput: 10k+ RPS</span>
                  <span class="text-[var(--accent-text)] font-semibold">DETAILS →</span>
                </div>
              </div>
            </div>

            <!-- 3 Real-World Convergence Scenarios -->
            <div class="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-7 shadow-sm">
              <div class="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[var(--border)] pb-4 mb-6">
                <div>
                  <div class="font-mono-tech text-[10px] font-bold text-[var(--accent-text)] uppercase tracking-wider mb-1">// CROSS-DISCIPLINE REAL-WORLD EVIDENCE</div>
                  <h4 class="font-mono-tech text-lg sm:text-xl font-bold text-[var(--text-1)]">End-to-End System Operation Scenarios</h4>
                  <p class="text-xs text-[var(--text-2)] mt-1">Demonstrating how the 4 disciplines and the AI Agent collaborate seamlessly under demanding scenarios.</p>
                </div>

                <div class="flex flex-wrap gap-2 font-mono-tech text-xs">
                  <button *ngFor="let sc of convergenceScenarios; let i = index; trackBy: trackByScenario" type="button"
                    (click)="selectScenario(i)"
                    [class.bg-[var(--accent)]]="activeScenarioIndex === i"
                    [style.color]="activeScenarioIndex === i ? (sessionService.currentTheme() === 'light' ? '#FFFFFF' : '#090F1C') : ''"
                    [class.font-bold]="activeScenarioIndex === i"
                    [class.bg-[var(--surface-2)]]="activeScenarioIndex !== i"
                    [class.text-[var(--text-2)]]="activeScenarioIndex !== i"
                    class="px-3 py-1.5 rounded border border-[var(--border)] transition-all hover:border-[var(--accent)] cursor-pointer">
                    SCENARIO {{ i + 1 }}
                  </button>

                  <button type="button" (click)="toggleScenarioPlay()"
                    class="px-3 py-1.5 rounded font-mono-tech text-xs font-bold border border-[var(--accent)] transition-all text-[var(--accent-text)] cursor-pointer"
                    [class.bg-[rgba(56,189,248,0.15)]]="isScenarioAutoPlaying">
                    {{ isScenarioAutoPlaying ? '⏸ PAUSE' : '▶ RUN SIMULATION FLOW' }}
                  </button>
                </div>
              </div>

              <div class="p-4 rounded-lg border border-[var(--border)] bg-[var(--surface-2)] mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 font-mono-tech">
                <div>
                  <div class="flex items-center gap-2 mb-1 flex-wrap">
                    <span class="px-2 py-0.5 rounded text-[10px] font-bold" [style.backgroundColor]="activeScenario.badgeColor" style="color: #090F1C;">
                      {{ activeScenario.badge }}
                    </span>
                    <span class="text-xs font-bold text-[var(--text-1)]">{{ activeScenario.title }}</span>
                  </div>
                  <div class="text-[11px] text-[var(--text-2)]">{{ activeScenario.description }}</div>
                </div>
                <div class="text-right self-start sm:self-center shrink-0">
                  <div class="text-[10px] text-[var(--text-3)]">RESOLUTION TIME (MTTR):</div>
                  <div class="text-sm font-bold text-[var(--accent-text)]">{{ activeScenario.totalTime }}</div>
                </div>
              </div>

              <div class="space-y-3 font-mono-tech">
                <div *ngFor="let step of activeScenario.steps; let sIdx = index; trackBy: trackByScenarioStep"
                  [class.step-active]="activeScenarioStepIdx === sIdx" [style.borderLeftColor]="step.badgeColor"
                  class="scenario-step-item p-4 rounded-lg border border-[var(--border)] bg-[var(--surface-2)] transition-all">
                  <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div class="flex items-center gap-3 flex-wrap">
                      <span class="w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold shrink-0"
                        [class.bg-[var(--border)]]="activeScenarioStepIdx !== sIdx"
                        [class.text-[var(--text-2)]]="activeScenarioStepIdx !== sIdx"
                        [style.backgroundColor]="activeScenarioStepIdx === sIdx ? step.badgeColor : null"
                        [style.color]="activeScenarioStepIdx === sIdx ? '#090F1C' : null">
                        {{ sIdx + 1 }}
                      </span>
                      <span class="px-2 py-0.5 rounded text-[10px] font-bold shrink-0" [style.color]="step.badgeColor"
                        [style.backgroundColor]="'rgba(' + (step.domainNum === '01' ? '125,211,252' : step.domainNum === '02' ? '56,189,248' : step.domainNum === '03' ? '245,158,11' : step.domainNum === '04' ? '168,85,247' : '125,211,252') + ', 0.15)'">
                        [{{ step.domainNum }}] {{ step.domainName }}
                      </span>
                      <span class="text-xs sm:text-sm font-bold text-[var(--text-1)]">{{ step.action }}</span>
                    </div>

                    <span class="px-2 py-0.5 rounded text-[10px] font-bold self-start sm:self-auto"
                      [style.color]="step.badgeColor" style="border: 1px solid currentColor;">
                      ● {{ step.status }}
                    </span>
                  </div>
                  <div class="mt-2 pl-9 text-[11px] text-[var(--text-2)] font-mono leading-relaxed">
                    ↳ {{ step.telemetry }}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  `,
})
export class StoragePageComponent implements OnDestroy {
  copied = false;
  currentAiStep = 1;
  isAiSimulating = false;
  readonly aiSteps: AiStepDetail[] = AI_ORCHESTRATOR_STEPS;
  private aiSimulationTimer: ReturnType<typeof setInterval> | null = null;

  selectedConvergenceTab: 'all' | '01' | '02' | '03' | '04' | 'ai' = 'all';
  activeScenarioIndex = 0;
  activeScenarioStepIdx = 0;
  isScenarioAutoPlaying = false;
  readonly convergenceDomains: ConvergenceDomain[] = CONVERGENCE_DOMAINS;
  readonly convergenceScenarios: ConvergenceScenario[] = CONVERGENCE_SCENARIOS;
  private scenarioTimer: ReturnType<typeof setInterval> | null = null;

  constructor(public sessionService: SessionService) {}

  ngOnDestroy(): void {
    if (this.aiSimulationTimer) {
      clearInterval(this.aiSimulationTimer);
    }
    if (this.scenarioTimer) {
      clearInterval(this.scenarioTimer);
    }
  }

  get currentStepData(): AiStepDetail {
    return this.aiSteps.find((s) => s.step === this.currentAiStep) || this.aiSteps[0];
  }

  get selectedDomainData(): ConvergenceDomain | null {
    if (this.selectedConvergenceTab === 'all') return null;
    return this.convergenceDomains.find((d) => d.id === this.selectedConvergenceTab) || null;
  }

  get activeScenario(): ConvergenceScenario {
    return this.convergenceScenarios[this.activeScenarioIndex] || this.convergenceScenarios[0];
  }

  selectAiStep(stepNumber: number): void {
    this.currentAiStep = stepNumber;
  }

  toggleAiSimulation(): void {
    this.isAiSimulating = !this.isAiSimulating;
    if (this.isAiSimulating) {
      if (this.aiSimulationTimer) {
        clearInterval(this.aiSimulationTimer);
      }
      this.aiSimulationTimer = setInterval(() => {
        this.currentAiStep = this.currentAiStep < 8 ? this.currentAiStep + 1 : 1;
      }, 2500);
    } else if (this.aiSimulationTimer) {
      clearInterval(this.aiSimulationTimer);
      this.aiSimulationTimer = null;
    }
  }

  selectConvergenceTab(tab: 'all' | '01' | '02' | '03' | '04' | 'ai'): void {
    this.selectedConvergenceTab = tab;
  }

  selectScenario(index: number): void {
    this.activeScenarioIndex = index;
    this.activeScenarioStepIdx = 0;
  }

  toggleScenarioPlay(): void {
    this.isScenarioAutoPlaying = !this.isScenarioAutoPlaying;
    if (this.isScenarioAutoPlaying) {
      if (this.scenarioTimer) {
        clearInterval(this.scenarioTimer);
      }
      this.scenarioTimer = setInterval(() => {
        const steps = this.activeScenario.steps;
        this.activeScenarioStepIdx =
          this.activeScenarioStepIdx < steps.length - 1 ? this.activeScenarioStepIdx + 1 : 0;
      }, 2000);
    } else if (this.scenarioTimer) {
      clearInterval(this.scenarioTimer);
      this.scenarioTimer = null;
    }
  }

  trackByStep(_index: number, step: AiStepDetail): number {
    return step.step;
  }

  trackByLog(index: number, log: AiLogMessage): string {
    return `${log.sender}-${index}`;
  }

  trackBySkill(index: number, skill: string): string {
    return skill || String(index);
  }

  trackByMetric(index: number, metric: ConvergenceMetric): string {
    return metric.label || String(index);
  }

  trackBySynergy(index: number, syn: ConvergenceSynergy): string {
    return syn.partnerNum || String(index);
  }

  trackByScenario(index: number, sc: ConvergenceScenario): string {
    return sc.id || String(index);
  }

  trackByScenarioStep(index: number, step: ScenarioStep): string {
    return `${step.domainNum}-${index}`;
  }

  copyCreds(): void {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText('test01 / 12345678');
      this.copied = true;
      setTimeout(() => (this.copied = false), 2000);
    }
  }
}
