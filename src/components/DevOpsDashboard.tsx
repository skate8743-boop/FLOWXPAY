import React from 'react';
import { Cpu, Server, GitBranch, Activity, CheckCircle2, Copy } from 'lucide-react';

export const DevOpsDashboard: React.FC = () => {
  const dockerCompose = `version: '3.8'

services:
  payflowx-backend:
    build:
      context: .
      dockerfile: Dockerfile
    ports:
      - "3000:3000"
    environment:
      - NODE_ENV=production
      - DATABASE_URL=postgres://payflowx_admin:SecurePass2026!@postgres:5432/payflowx_db
      - REDIS_URL=redis://redis:6379
      - GEMINI_API_KEY=\${GEMINI_API_KEY}
    depends_on:
      - postgres
      - redis
    restart: always

  postgres:
    image: postgres:16-alpine
    environment:
      POSTGRES_DB: payflowx_db
      POSTGRES_USER: payflowx_admin
      POSTGRES_PASSWORD: SecurePass2026!
    ports:
      - "5432:5432"
    volumes:
      - pgdata:/var/lib/postgresql/data

  redis:
    image: redis:7-alpine
    ports:
      - "6379:6379"

volumes:
  pgdata:`;

  const githubActions = `name: PayFlowX CI/CD Pipeline

on:
  push:
    branches: [ main ]

jobs:
  test-and-build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: 20
      - run: npm ci
      - run: npm run lint
      - run: npm run build
      - name: Deploy to Cloud Run
        uses: google-github-actions/deploy-cloudrun@v1
        with:
          service: payflowx-core
          region: europe-west2`;

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 space-y-6 text-slate-100">
      {/* Header */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 flex items-center justify-between">
        <div>
          <div className="flex items-center space-x-2">
            <Cpu className="w-6 h-6 text-emerald-400" />
            <h1 className="text-2xl font-extrabold tracking-tight text-white">
              DevOps Infrastructure & Deployment Specifications
            </h1>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Docker, Docker Compose, GitHub Actions CI/CD, Nginx reverse proxy & Prometheus monitoring
          </p>
        </div>

        <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
          Cloud Run Microservices Target
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Docker Compose Specs */}
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-5 space-y-3 font-mono text-xs">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <div className="flex items-center space-x-2 text-white font-bold">
              <Server className="w-4 h-4 text-emerald-400" />
              <span>docker-compose.yml Specification</span>
            </div>
          </div>

          <pre className="bg-slate-950 p-4 rounded-2xl text-[11px] text-emerald-400 overflow-x-auto max-h-[360px] border border-slate-800">
            <code>{dockerCompose}</code>
          </pre>
        </div>

        {/* GitHub Actions Pipeline */}
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-5 space-y-3 font-mono text-xs">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <div className="flex items-center space-x-2 text-white font-bold">
              <GitBranch className="w-4 h-4 text-emerald-400" />
              <span>.github/workflows/deploy.yml</span>
            </div>
          </div>

          <pre className="bg-slate-950 p-4 rounded-2xl text-[11px] text-teal-300 overflow-x-auto max-h-[360px] border border-slate-800">
            <code>{githubActions}</code>
          </pre>
        </div>
      </div>
    </div>
  );
};
