import React, { useState } from 'react';
import {
  X,
  Code2,
  Copy,
  Check,
  Zap,
  Server,
  Key,
  Shield,
  Layers,
  Sparkles,
  ExternalLink,
  Bot
} from 'lucide-react';

export default function WxoConfigModal({ isOpen, onClose }) {
  const [copied, setCopied] = useState(false);
  const [activeTab, setActiveTab] = useState('agent-yaml');

  if (!isOpen) return null;

  const agentYaml = `name: west_allis_municipal_navigator
display_name: "City of West Allis AI Navigator"
description: >
  Autonomous IBM watsonx Orchestrate (WXO) municipal agent for the City of West Allis, Wisconsin.
  Guides residents through permits, garbage & recycling routes, utility payments, and 311 requests.
kind: native
version: 2.6.0

llm:
  model_id: "ibm/granite-3-8b-instruct"
  temperature: 0.1
  top_p: 0.9

instructions: |
  You are the official AI Navigator for the City of West Allis, Wisconsin (www.westalliswi.gov).
  Ground your responses in official municipal ordinances, fee schedules, and DPW policies.
  Always provide direct actionable navigation links and clear plain-English answers.

skills:
  - id: municipal_deep_navigator
    source: "./skills/municipal_navigation.yaml"
    description: "Semantic routing and deep-linking across city departments and pages"

  - id: waste_recycling_engine
    source: "./skills/waste_schedule.yaml"
    description: "Address & quadrant lookup for curbside collection & drop-off site rules"

  - id: permit_licensing_wizard
    source: "./skills/permit_finder.yaml"
    description: "Evaluates project permit requirements, fees, and OpenGov applications"

  - id: treasury_payment_gateway
    source: "./skills/payments_citations.yaml"
    description: "Guides water utility, property tax, and parking ticket payments"

  - id: fixit_311_dispatcher
    source: "./skills/service_request_311.yaml"
    description: "Creates and tracks citizen work orders for potholes and street repairs"

integrations:
  - name: OpenGov_Permitting_API
    auth_type: oauth2
    base_url: "https://westalliswi.portal.opengov.com/api/v1"
  - name: DPW_GIS_Route_Service
    auth_type: api_key
    base_url: "https://gis.westalliswi.gov/arcgis/rest/services"`;

  const openApiSpec = `{
  "openapi": "3.0.3",
  "info": {
    "title": "City of West Allis Municipal Services API",
    "description": "watsonx Orchestrate OpenAPI Tool Definition for West Allis Portal",
    "version": "1.0.0"
  },
  "servers": [
    { "url": "https://api.westalliswi.gov/v1" }
  ],
  "paths": {
    "/waste/schedule": {
      "get": {
        "operationId": "getWasteScheduleByAddress",
        "summary": "Retrieve garbage, recycling, and leaf pickup days",
        "parameters": [
          { "name": "address", "in": "query", "required": true, "schema": { "type": "string" } }
        ],
        "responses": {
          "200": { "description": "Collection schedule and Week A/B cycle" }
        }
      }
    },
    "/permits/calculate-fee": {
      "post": {
        "operationId": "calculatePermitFee",
        "summary": "Calculate municipal fee and requirements for project type",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "properties": {
                  "project_type": { "type": "string", "enum": ["fence", "deck", "water_heater", "dumpster"] },
                  "square_footage": { "type": "number" }
                }
              }
            }
          }
        }
      }
    }
  }
}`;

  const handleCopy = (text) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-slate-900 border border-slate-700 rounded-2xl w-full max-w-4xl max-h-[90vh] flex flex-col shadow-2xl overflow-hidden animate-slide-up text-slate-100">
        
        {/* Modal Header */}
        <div className="bg-slate-950 border-b border-slate-800 px-6 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 rounded-lg bg-wxo-blue/20 text-wxo-cyan border border-wxo-blue/40 flex items-center justify-center">
              <Bot className="w-4 h-4 text-amber-300" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h3 className="text-base font-bold text-white font-sans">
                  IBM watsonx Orchestrate (WXO) Agent Specifications
                </h3>
                <span className="bg-wxo-blue/30 text-wxo-cyan border border-wxo-blue/50 text-[10px] font-mono px-2 py-0.5 rounded">
                  ADK Spec v2.6
                </span>
              </div>
              <p className="text-xs text-slate-400">
                City of West Allis Municipal Agent Architecture & Declarative YAML
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation Tabs */}
        <div className="bg-slate-950/90 border-b border-slate-800 px-6 pt-2 flex space-x-4 text-xs font-mono">
          <button
            onClick={() => setActiveTab('agent-yaml')}
            className={`pb-2 border-b-2 font-bold transition-colors ${
              activeTab === 'agent-yaml' ? 'border-wxo-blue text-wxo-cyan' : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            agent.yaml (Orchestration Spec)
          </button>
          <button
            onClick={() => setActiveTab('openapi')}
            className={`pb-2 border-b-2 font-bold transition-colors ${
              activeTab === 'openapi' ? 'border-wxo-blue text-wxo-cyan' : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            openapi_tools.json (Skills Interface)
          </button>
        </div>

        {/* Code Content View */}
        <div className="flex-1 p-6 overflow-y-auto font-mono text-xs bg-slate-950/95 relative">
          <div className="absolute top-4 right-6 flex items-center space-x-2">
            <button
              onClick={() => handleCopy(activeTab === 'agent-yaml' ? agentYaml : openApiSpec)}
              className="px-2.5 py-1 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 rounded text-[11px] flex items-center space-x-1.5 transition-colors"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied to Clipboard' : 'Copy Spec'}</span>
            </button>
          </div>

          <pre className="text-slate-300 leading-relaxed overflow-x-auto whitespace-pre">
            {activeTab === 'agent-yaml' ? agentYaml : openApiSpec}
          </pre>
        </div>

        {/* Modal Footer */}
        <div className="bg-slate-950 border-t border-slate-800 px-6 py-3 flex items-center justify-between text-xs text-slate-400">
          <span>Ready for deployment with watsonx Orchestrate ADK CLI (`orchestrate agent import`)</span>
          <button
            onClick={onClose}
            className="px-4 py-1.5 bg-wxo-blue hover:bg-blue-600 text-white font-bold rounded-lg text-xs"
          >
            Close Inspector
          </button>
        </div>

      </div>
    </div>
  );
}
