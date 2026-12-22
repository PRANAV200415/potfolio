import { useState } from 'react';
import {
  CheckCircle2,
  FileText,
  ShieldCheck,
  AlertTriangle,
  Play,
  Lock,
  Unlock,
  Upload,
  Sparkles,
  ArrowRight,
  Terminal,
  Database,
} from 'lucide-react';
import { useMagnetic } from '../../lib/gsap';

/* -------------------------------------------------------------------------- */
/* 1. Enterprise GST Litigation & Advisory RAG (Dual Interactive Demos)       */
/* -------------------------------------------------------------------------- */
interface OperationalPreset {
  id: string;
  label: string;
  promptPreview: string;
  riskLevel: 'High Compliance Risk' | 'Moderate Risk';
  shortAnswer: string;
  provision: string;
  requiredDocs: string[];
  formsAndRecords: string;
  complianceRisk: string;
  nextAction: string;
  corpusSource: string;
  corpusRef: string;
  groundingChecks: { label: string; status: 'PASS' | 'WARN'; detail: string }[];
}

const OPERATIONAL_PRESETS: OperationalPreset[] = [
  {
    id: 'job-work-itc04',
    label: 'Job-Work & ITC-04',
    promptPreview: 'What are the challan, return timeline, and ITC-04 filing rules for sending inputs to a job worker?',
    riskLevel: 'High Compliance Risk',
    shortAnswer:
      'Inputs/capital goods may be sent to a job worker without tax payment under a Delivery Challan and must be returned within 1 year (inputs) or 3 years (capital goods), reported in Form GST ITC-04.',
    provision: 'Section 143 of CGST Act, 2017 · Rule 45 & Rule 55 of CGST Rules',
    requiredDocs: [
      'Delivery Challan (Rule 55) with HSN, quantity, taxable value, and job-worker GSTIN',
      'E-Way Bill (mandatory for inter-state movement irrespective of consignment value)',
      'Job-worker inward receipt & processing register',
    ],
    formsAndRecords:
      'Form GST ITC-04 (Half-yearly for AATO > ₹5 Cr; Annual for AATO ≤ ₹5 Cr). Challan fields: Challan No./Date, Nature of Processing, UQC, Quantity, Taxable Value.',
    complianceRisk:
      'Deemed Supply Risk: Unreturned inputs >1 year or capital goods >3 years trigger deemed supply from original dispatch date with 18% interest.',
    nextAction:
      'Reconcile open job-work challans older than 270 days and schedule Form ITC-04 filing before the 25th of the month following the period.',
    corpusSource: 'CBIC Circular No. 38/12/2018-GST (Scraped Portal PDF)',
    corpusRef: 'qdrant://gst_circulars_hybrid_v2 · Score 0.96',
    groundingChecks: [
      { label: 'Source URL & Checksum Verified', status: 'PASS', detail: 'cbic-gst.gov.in SHA-256 matched' },
      { label: 'Section 143 & Rule 45 Cross-Links', status: 'PASS', detail: '100% span-grounded (0 hallucinations)' },
    ],
  },
  {
    id: 'direct-dispatch',
    label: 'Direct Dispatch',
    promptPreview: 'Can a principal supply goods directly from an unregistered job worker’s premises to the end customer?',
    riskLevel: 'High Compliance Risk',
    shortAnswer:
      'Goods may be supplied directly from the job worker’s premises only if the principal declares the job worker’s place as an Additional Place of Business (APOB), unless the job worker is GST-registered.',
    provision: 'Section 143(1)(b) Proviso · Section 22 / Rule 45(4) · CBIC Circular 38/12/2018-GST',
    requiredDocs: [
      'Principal Tax Invoice issued to end customer (Rule 46)',
      'Job Worker Registration Certificate OR Principal REG-14 APOB amendment',
      'E-Way Bill showing "Dispatch From" as Job Worker premises and "Bill From" as Principal',
    ],
    formsAndRecords:
      'Form GST REG-14 (if job worker is unregistered) + Form GST ITC-04 Table 5A/5B dispatch mapping.',
    complianceRisk:
      'Detention & Penalty (Sec. 129): Direct dispatch without APOB declaration or valid job-worker GSTIN risks goods seizure during transit.',
    nextAction:
      'Verify job-worker GSTIN active status on portal; if unregistered, file REG-14 APOB endorsement prior to generating E-Way Bill.',
    corpusSource: 'CBIC Circular No. 38/12/2018-GST · Para 9.3',
    corpusRef: 'qdrant://gst_circulars_hybrid_v2 · Score 0.94',
    groundingChecks: [
      { label: 'APOB & REG-14 Rule Verified', status: 'PASS', detail: 'Rule 45(4) span matched' },
      { label: 'Transit Detention Risk Flagged', status: 'WARN', detail: 'Sec. 129 penalty check active' },
    ],
  },
  {
    id: 'gstr-2b-3b',
    label: 'GSTR-2B vs 3B',
    promptPreview: 'How should temporary ITC mismatches between GSTR-2B and Purchase Register be handled in GSTR-3B?',
    riskLevel: 'Moderate Risk',
    shortAnswer:
      'Eligible ITC in GSTR-3B is strictly capped by auto-drafted GSTR-2B statements; temporary mismatches must be parked in Electronic Credit Reversal & Re-claimed Statement (ECRRS).',
    provision: 'Section 16(2)(aa) CGST Act · Rule 36(4) · CBIC Circular 183/15/2022-GST',
    requiredDocs: [
      'GSTR-2B auto-drafted ITC statement vs Purchase Register',
      'Supplier tax invoices & bank payment proofs within 180 days (Sec. 16(2) 2nd Proviso)',
      'CA/CMA certificate or supplier declaration (for FY 2017–19 Circular 183 claims)',
    ],
    formsAndRecords:
      'GSTR-3B Table 4(A)(5) & 4(B)(2) reversal tracking + Electronic Credit Reversal Statement ledger.',
    complianceRisk:
      'DRC-01 Demand Risk: Excess claim over GSTR-2B triggers automated DRC-01C intimation and Rule 88D interest/reversal notice.',
    nextAction:
      'Flag non-compliant vendors in ERP, issue automated supplier follow-up notices, and file DRC-03/DRC-06 response if variance exceeds threshold.',
    corpusSource: 'Notification No. 56/2023 + Circular 183/15/2022-GST',
    corpusRef: 'qdrant://gst_forms_and_notices_v2 · Score 0.95',
    groundingChecks: [
      { label: 'Rule 36(4) & 88D Grounded', status: 'PASS', detail: 'Latest CBIC amendment verified' },
      { label: 'DRC-01C Intimation Threshold', status: 'PASS', detail: 'Reconciliation rule active' },
    ],
  },
];

type DetailTab = 'overview' | 'docs' | 'risk' | 'corpus';

function GstRagDemo() {
  const [presetId, setPresetId] = useState(OPERATIONAL_PRESETS[0].id);
  const [hasRun, setHasRun] = useState(false);
  const [isSimulating, setIsSimulating] = useState(false);
  const [activeTab, setActiveTab] = useState<DetailTab>('overview');
  const [exportToast, setExportToast] = useState(false);
  const runBtnRef = useMagnetic<HTMLButtonElement>(0.22);

  const preset = OPERATIONAL_PRESETS.find((p) => p.id === presetId) ?? OPERATIONAL_PRESETS[0];

  const handleRunSimulation = () => {
    setIsSimulating(true);
    setTimeout(() => {
      setIsSimulating(false);
      setHasRun(true);
    }, 350);
  };

  const handleSelectChange = (id: string) => {
    setPresetId(id);
    setHasRun(false);
    setIsSimulating(false);
    setExportToast(false);
    setActiveTab('overview');
  };

  return (
    <div className="space-y-5">
      {/* Step 1: 1 Preset Selector + 1 Primary Action Button */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <label className="block text-xs font-bold tracking-wide text-slate-600 uppercase">
          1. Select Preset Scenario
          <select
            value={presetId}
            onChange={(e) => handleSelectChange(e.target.value)}
            className="mt-1.5 block w-full rounded-xl border border-slate-200 bg-[#F6F8FC] px-3.5 py-2.5 text-sm font-semibold text-slate-900 focus:border-[#3730A3] focus:outline-none sm:w-[300px]"
          >
            {OPERATIONAL_PRESETS.map((p) => (
              <option key={p.id} value={p.id}>
                {p.label}
              </option>
            ))}
          </select>
        </label>

        <div className="flex flex-wrap items-center gap-2.5">
          {!hasRun ? (
            <button
              ref={runBtnRef}
              type="button"
              disabled={isSimulating}
              onClick={handleRunSimulation}
              className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#3730A3] px-5 py-2.5 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-indigo-900 active:scale-[0.99] disabled:opacity-60"
            >
              <Play className="h-3.5 w-3.5" />
              {isSimulating ? 'Running Agent...' : 'Run Agent Simulation'}
            </button>
          ) : (
            <button
              type="button"
              onClick={() => {
                setHasRun(false);
                setExportToast(false);
              }}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
            >
              Reset
            </button>
          )}
        </div>
      </div>

      {/* 1-Line Prompt Preview */}
      <div className="rounded-xl border border-slate-200 bg-[#F6F8FC] px-4 py-2.5 text-xs text-slate-700">
        <span className="font-bold text-[#3730A3]">Query: </span>
        {preset.promptPreview}
      </div>

      {/* Step 2: Verdict First (Short Answer + Risk Level Pill) */}
      <div
        className={`rounded-xl border border-slate-200 bg-white p-5 shadow-2xs transition-opacity duration-200 ${
          isSimulating ? 'animate-pulse opacity-60' : 'opacity-100'
        }`}
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-[11px] font-bold tracking-wider text-[#3730A3] uppercase">
            Operational Verdict
          </span>
          <span
            className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${
              preset.riskLevel === 'High Compliance Risk'
                ? 'border-amber-200 bg-amber-50 text-amber-800'
                : 'border-sky-200 bg-sky-50 text-[#0284C7]'
            }`}
          >
            {preset.riskLevel}
          </span>
        </div>
        <p className="mt-2 text-sm leading-relaxed text-slate-800">
          {preset.shortAnswer}
        </p>
      </div>

      {/* Progressive Disclosure Tabs (Shown after clicking Run Agent Simulation) */}
      {hasRun && (
        <div className="space-y-4 rounded-xl border border-slate-200 bg-[#F6F8FC] p-4">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3">
            <div className="flex flex-wrap gap-1.5">
              {(
                [
                  ['overview', 'Overview'],
                  ['docs', 'Documents & Forms'],
                  ['risk', 'Risk & Filing Action'],
                  ['corpus', 'Corpus & Grounding'],
                ] as [DetailTab, string][]
              ).map(([tabKey, tabLabel]) => (
                <button
                  key={tabKey}
                  type="button"
                  onClick={() => setActiveTab(tabKey)}
                  className={`cursor-pointer rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                    activeTab === tabKey
                      ? 'bg-[#3730A3] text-white shadow-2xs'
                      : 'bg-white text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {tabLabel}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setExportToast(true)}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-[#059669] hover:bg-emerald-100"
            >
              <FileText className="h-3.5 w-3.5" />
              Export DOCX Brief
            </button>
          </div>

          {exportToast && (
            <div className="flex items-center justify-between rounded-lg border border-emerald-200 bg-emerald-50 px-3.5 py-2 text-xs text-emerald-900">
              <span>
                <strong>Simulated DOCX Export Ready:</strong> {preset.id.toUpperCase()}_Operational_SOP.docx
              </span>
              <button
                type="button"
                onClick={() => setExportToast(false)}
                className="cursor-pointer font-semibold underline"
              >
                Dismiss
              </button>
            </div>
          )}

          {activeTab === 'overview' && (
            <div className="rounded-xl border border-slate-200 bg-white p-4">
              <div className="text-[11px] font-bold tracking-wide text-[#0284C7] uppercase">
                Applicable Statutory Provision
              </div>
              <p className="mt-1 font-mono text-xs font-semibold text-slate-800">
                {preset.provision}
              </p>
            </div>
          )}

          {activeTab === 'docs' && (
            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-xl border border-slate-200 bg-white p-4">
                <div className="text-[11px] font-bold tracking-wide text-[#3730A3] uppercase">
                  Required Documents
                </div>
                <ul className="mt-2 space-y-1.5 text-xs text-slate-700">
                  {preset.requiredDocs.map((doc) => (
                    <li key={doc} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#059669]" />
                      <span>{doc}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-xl border border-slate-200 bg-white p-4">
                <div className="text-[11px] font-bold tracking-wide text-[#3730A3] uppercase">
                  Forms &amp; Records
                </div>
                <p className="mt-2 text-xs leading-relaxed text-slate-700">
                  {preset.formsAndRecords}
                </p>
              </div>
            </div>
          )}

          {activeTab === 'risk' && (
            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-xl border border-amber-200 bg-amber-50/80 p-4">
                <div className="flex items-center gap-1.5 text-[11px] font-bold tracking-wide text-[#D97706] uppercase">
                  <AlertTriangle className="h-3.5 w-3.5" />
                  Compliance Risk
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-amber-900">
                  {preset.complianceRisk}
                </p>
              </div>
              <div className="rounded-xl border border-emerald-200 bg-emerald-50/80 p-4">
                <div className="text-[11px] font-bold tracking-wide text-[#059669] uppercase">
                  Recommended Next Action
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-emerald-950">
                  {preset.nextAction}
                </p>
              </div>
            </div>
          )}

          {activeTab === 'corpus' && (
            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-xl border border-slate-200 bg-white p-4">
                <div className="flex items-center gap-1.5 text-[11px] font-bold tracking-wide text-[#0284C7] uppercase">
                  <Database className="h-3.5 w-3.5" />
                  Scraped Corpus Reference
                </div>
                <div className="mt-1.5 text-xs font-semibold text-slate-900">
                  {preset.corpusSource}
                </div>
                <div className="mt-1 font-mono text-[11px] text-slate-500">
                  {preset.corpusRef}
                </div>
              </div>
              <div className="rounded-xl border border-slate-200 bg-white p-4">
                <div className="flex items-center gap-1.5 text-[11px] font-bold tracking-wide text-[#3730A3] uppercase">
                  <ShieldCheck className="h-3.5 w-3.5 text-[#059669]" />
                  Grounding Checks
                </div>
                <div className="mt-2 space-y-1.5">
                  {preset.groundingChecks.map((g) => (
                    <div key={g.label} className="flex items-center gap-2 text-xs text-slate-700">
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#059669]" />
                      <span className="font-semibold">{g.label}:</span>
                      <span className="text-slate-500">{g.detail}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 2. NyayaSetu – AI-Powered Indian Legal Assistant Demo                      */
/* -------------------------------------------------------------------------- */
interface LegalPreset {
  id: string;
  question: string;
  corpus: string;
  mysqlFactRef: string;
  passages: { source: string; similarity: string; text: string }[];
  answer: string;
}

const LEGAL_PRESETS: LegalPreset[] = [
  {
    id: 'art-32',
    question: 'What constitutional remedies are guaranteed under Article 32?',
    corpus: 'Constitution of India · Part III',
    mysqlFactRef: 'MySQL Fact: ART_32_WRITS',
    passages: [
      {
        source: 'Article 32(1) & 32(2) — Right to Constitutional Remedies',
        similarity: '0.94',
        text: 'The right to move the Supreme Court by appropriate proceedings for enforcement of Fundamental Rights is guaranteed, empowering the Court to issue writs including habeas corpus, mandamus, prohibition, quo warranto, and certiorari.',
      },
      {
        source: 'Article 226 — High Court Writ Jurisdiction',
        similarity: '0.86',
        text: 'High Courts hold concurrent writ powers for Fundamental Rights as well as for any other legal purpose within their territorial jurisdiction.',
      },
    ],
    answer:
      'Article 32 is itself a Fundamental Right enabling citizens to directly petition the Supreme Court when any Part III right is violated. The Supreme Court may issue five prerogative writs—Habeas Corpus, Mandamus, Prohibition, Quo Warranto, and Certiorari—to enforce compliance.',
  },
  {
    id: 'art-21',
    question: 'How does Article 21 protect personal liberty and due process?',
    corpus: 'Constitution of India · Fundamental Rights',
    mysqlFactRef: 'MySQL Fact: ART_21_LIBERTY',
    passages: [
      {
        source: 'Article 21 — Protection of Life and Personal Liberty',
        similarity: '0.95',
        text: 'No person shall be deprived of his life or personal liberty except according to procedure established by law.',
      },
      {
        source: 'Maneka Gandhi vs Union of India (Constitutional Principle)',
        similarity: '0.89',
        text: 'Procedure established by law under Article 21 must be fair, just, and reasonable—not arbitrary, fanciful, or oppressive.',
      },
    ],
    answer:
      'Article 21 applies to both citizens and non-citizens, prohibiting deprivation of life or personal liberty unless backed by a valid law whose procedure is fair, just, and non-arbitrary.',
  },
  {
    id: 'contract-73',
    question: 'When can compensation be claimed for breach of contract under Section 73?',
    corpus: 'Indian Contract Act, 1872',
    mysqlFactRef: 'MySQL Fact: ICA_SEC73_DAMAGES',
    passages: [
      {
        source: 'Section 73 — Compensation for loss or damage caused by breach',
        similarity: '0.93',
        text: 'The injured party is entitled to receive compensation for any loss or damage which naturally arose in the usual course of things from the breach, or which the parties knew when making the contract.',
      },
    ],
    answer:
      'Under Section 73 of the Indian Contract Act, 1872, damages are recoverable for direct, foreseeable losses arising naturally from the breach, excluding remote or indirect losses unless specifically contemplated at contract formation.',
  },
];

function NyayaSetuDemo() {
  const [selectedId, setSelectedId] = useState(LEGAL_PRESETS[0].id);
  const [isRetrieving, setIsRetrieving] = useState(false);
  const [activeId, setActiveId] = useState(LEGAL_PRESETS[0].id);
  const queryBtnRef = useMagnetic<HTMLButtonElement>(0.22);

  const preset = LEGAL_PRESETS.find((p) => p.id === activeId) ?? LEGAL_PRESETS[0];

  const handleRunQuery = () => {
    setIsRetrieving(true);
    setTimeout(() => {
      setActiveId(selectedId);
      setIsRetrieving(false);
    }, 350);
  };

  return (
    <div className="space-y-4">
      {/* Full-width dropdown row above Run Query so text never truncates */}
      <div className="space-y-3">
        <label className="block text-xs font-semibold tracking-wide text-[#475569] uppercase">
          Select Preset Legal Query
          <select
            value={selectedId}
            onChange={(e) => setSelectedId(e.target.value)}
            className="mt-1.5 block w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-2.5 text-sm font-medium text-[#111827] focus:border-[#4338CA] focus:outline-none"
          >
            {LEGAL_PRESETS.map((p) => (
              <option key={p.id} value={p.id}>
                {p.question}
              </option>
            ))}
          </select>
        </label>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            ref={queryBtnRef}
            type="button"
            onClick={handleRunQuery}
            disabled={isRetrieving}
            className="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#4338CA] px-5 py-2.5 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-[#3730A3] active:scale-[0.99] disabled:opacity-60"
          >
            <Play className="h-3.5 w-3.5" />
            {isRetrieving ? 'Retrieving FAISS...' : 'Run Query'}
          </button>

          <span className="rounded-full border border-[#99F6E4] bg-[#F0FDFA] px-3 py-1 font-mono text-xs font-semibold text-[#0F766E]">
            Angular · Flask · Sentence-BERT · FAISS · {preset.mysqlFactRef} · Ollama
          </span>
        </div>
      </div>

      {/* Evaluated Benchmark Strip (BM25 vs FAISS) with Color Legend */}
      <div className="space-y-2 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3 text-xs">
        <div className="flex flex-wrap items-center justify-between gap-2 px-1">
          <span className="font-semibold text-[#475569]">
            Evaluated Retrieval Benchmark (BM25 vs. FAISS)
          </span>
          <span className="inline-flex items-center gap-3 text-[11px] font-medium">
            <span className="inline-flex items-center gap-1 text-[#475569]">
              <span className="h-2 w-2 rounded-full bg-[#64748B]" />
              BM25
            </span>
            <span className="inline-flex items-center gap-1 text-[#0F766E]">
              <span className="h-2 w-2 rounded-full bg-[#0F766E]" />
              FAISS
            </span>
          </span>
        </div>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
          <div className="rounded-lg bg-white px-3 py-2">
            <span className="font-bold text-[#475569] uppercase">Accuracy@1: </span>
            <span className="font-mono font-semibold tabular-nums">
              <span className="text-[#475569]">0.00</span>{' '}
              <span className="text-[#94A3B8]">vs</span>{' '}
              <span className="text-[#0F766E]">0.40</span>
            </span>
          </div>
          <div className="rounded-lg bg-white px-3 py-2">
            <span className="font-bold text-[#475569] uppercase">Precision: </span>
            <span className="font-mono font-semibold tabular-nums">
              <span className="text-[#475569]">0.62</span>{' '}
              <span className="text-[#94A3B8]">vs</span>{' '}
              <span className="text-[#0F766E]">0.81</span>
            </span>
          </div>
          <div className="rounded-lg bg-white px-3 py-2">
            <span className="font-bold text-[#475569] uppercase">Recall: </span>
            <span className="font-mono font-semibold tabular-nums">
              <span className="text-[#475569]">0.55</span>{' '}
              <span className="text-[#94A3B8]">vs</span>{' '}
              <span className="text-[#0F766E]">0.76</span>
            </span>
          </div>
        </div>
      </div>

      <div
        className={`grid gap-4 transition-opacity duration-200 lg:grid-cols-12 ${
          isRetrieving ? 'opacity-50' : 'opacity-100'
        }`}
      >
        <div className="rounded-xl border border-slate-200 bg-white p-4 lg:col-span-6">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold tracking-wide text-[#3730A3] uppercase">
              Ollama Local LLM Answer
            </span>
            <span className="text-[11px] text-slate-500">{preset.corpus}</span>
          </div>
          <p className="mt-2.5 text-sm leading-relaxed text-slate-800">{preset.answer}</p>
        </div>

        <div className="space-y-2.5 lg:col-span-6">
          <div className="text-[11px] font-bold tracking-wide text-slate-500 uppercase">
            FAISS Retrieved Source Passages
          </div>
          {preset.passages.map((psg) => (
            <div
              key={psg.source}
              className="rounded-xl border border-slate-200 bg-[#F6F8FC] p-3.5"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold text-[#3730A3]">{psg.source}</span>
                <span className="rounded bg-sky-50 px-2 py-0.5 font-mono text-[11px] font-semibold text-[#0284C7]">
                  cos: {psg.similarity}
                </span>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{psg.text}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 3. Enterprise Material Management & Procurement Platform Demo              */
/* -------------------------------------------------------------------------- */
const PROCUREMENT_STAGES = [
  {
    code: 'MR',
    name: 'Material Requisition',
    role: 'Site Engineer',
    status: 'SUBMITTED',
    detail: '240 MT TMT Steel Bars requested for Site B-04; BOQ quantity validated.',
  },
  {
    code: 'PR',
    name: 'Purchase Requisition',
    role: 'Procurement Lead',
    status: 'BUDGET_APPROVED',
    detail: 'Cost center CC-402 budget check passed (₹18.4L).',
  },
  {
    code: 'RFQ',
    name: 'Request for Quotation',
    role: 'Vendor Desk',
    status: 'QUOTES_COMPARED',
    detail: '3 vendor bids received; L1 vendor selected with 14-day delivery SLA.',
  },
  {
    code: 'PO',
    name: 'Purchase Order',
    role: 'Finance Controller',
    status: 'PO_ISSUED',
    detail: 'PO-2026-1192 signed and dispatched to vendor portal.',
  },
];

function ProcurementDemo() {
  const [stepIdx, setStepIdx] = useState(1);
  const [escalated, setEscalated] = useState(false);
  const stage = PROCUREMENT_STAGES[stepIdx];

  return (
    <div className="space-y-5">
      <div className="grid gap-2.5 sm:grid-cols-4">
        {PROCUREMENT_STAGES.map((s, idx) => {
          const active = idx === stepIdx;
          const completed = idx < stepIdx;
          return (
            <button
              key={s.code}
              type="button"
              onClick={() => setStepIdx(idx)}
              className={`cursor-pointer rounded-xl border p-3.5 text-left transition-all ${
                active
                  ? 'border-[#3730A3] bg-[#3730A3] text-white shadow-sm'
                  : completed
                    ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                    : 'border-slate-200 bg-[#F6F8FC] text-slate-700'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-bold">{s.code}</span>
                <span className="text-[10px] font-semibold uppercase opacity-80">
                  {completed ? 'Done' : active ? 'Active' : 'Pending'}
                </span>
              </div>
              <div className="mt-1 text-sm font-bold">{s.name}</div>
              <div className="mt-0.5 text-[11px] opacity-80">Role: {s.role}</div>
            </button>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-[#F6F8FC] p-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs font-bold text-[#3730A3]">
              {stage.code} · {stage.status}
            </span>
            {escalated && (
              <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-semibold text-amber-800">
                <AlertTriangle className="h-3 w-3" />
                SLA Escalated (&gt;24h) → Director Notified
              </span>
            )}
          </div>
          <p className="mt-1 text-sm text-slate-700">{stage.detail}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setEscalated((v) => !v)}
            className="cursor-pointer rounded-lg border border-amber-300 bg-amber-50 px-3 py-1.5 text-xs font-semibold text-amber-900 hover:bg-amber-100"
          >
            {escalated ? 'Clear SLA Escalation' : 'Simulate SLA Breach'}
          </button>
          <button
            type="button"
            onClick={() => setStepIdx((i) => (i + 1) % PROCUREMENT_STAGES.length)}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-[#3730A3] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-indigo-900"
          >
            Advance Stage
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 4. Enterprise Document Management Vault Demo                               */
/* -------------------------------------------------------------------------- */
interface VaultAudit {
  id: number;
  version: string;
  action: string;
  actor: string;
  time: string;
}

function DocVaultDemo() {
  const [minorVersion, setMinorVersion] = useState(0);
  const [locked, setLocked] = useState(false);
  const [audits, setAudits] = useState<VaultAudit[]>([
    {
      id: 1,
      version: 'v1.0',
      action: 'UPLOAD_INITIAL (S3 SSE-Encrypted)',
      actor: 'compliance.lead@enterprise',
      time: '10:14 IST',
    },
  ]);

  const currentVersion = `v1.${minorVersion}`;

  const handleBumpVersion = () => {
    if (locked) return;
    const nextMinor = minorVersion + 1;
    const nextVer = `v1.${nextMinor}`;
    setMinorVersion(nextMinor);
    setAudits((prev) => [
      {
        id: prev.length + 1,
        version: nextVer,
        action: 'VERSION_BUMP (Pre-signed S3 PUT)',
        actor: 'tech.lead@enterprise',
        time: 'Just now',
      },
      ...prev,
    ]);
  };

  const handleToggleLock = () => {
    const nextLocked = !locked;
    setLocked(nextLocked);
    setAudits((prev) => [
      {
        id: prev.length + 1,
        version: currentVersion,
        action: nextLocked ? 'APPROVAL_LOCK_ENABLED' : 'APPROVAL_LOCK_RELEASED',
        actor: 'auditor@enterprise',
        time: 'Just now',
      },
      ...prev,
    ]);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200 bg-[#F6F8FC] p-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="font-mono text-sm font-bold text-[#3730A3]">
              ISO-27001-Control-Matrix.pdf
            </span>
            <span className="rounded-md bg-sky-50 px-2 py-0.5 font-mono text-xs font-semibold text-[#0284C7]">
              {currentVersion}
            </span>
            <span
              className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                locked
                  ? 'bg-amber-100 text-amber-800'
                  : 'bg-emerald-100 text-emerald-800'
              }`}
            >
              {locked ? <Lock className="h-3 w-3" /> : <Unlock className="h-3 w-3" />}
              {locked ? 'Locked (Read-Only)' : 'Unlocked (Editable)'}
            </span>
          </div>
          <p className="mt-1 text-xs text-slate-500">
            Uploads blocked while approval lock is active. Every action writes an immutable PostgreSQL audit row.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            disabled={locked}
            onClick={handleBumpVersion}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-[#3730A3] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-indigo-900 disabled:cursor-not-allowed disabled:opacity-45"
          >
            <Upload className="h-3.5 w-3.5" />
            Upload &amp; Bump (v1.{minorVersion} → v1.{minorVersion + 1})
          </button>
          <button
            type="button"
            onClick={handleToggleLock}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-900 hover:bg-slate-100"
          >
            {locked ? <Unlock className="h-3.5 w-3.5" /> : <Lock className="h-3.5 w-3.5" />}
            {locked ? 'Unlock Document' : 'Enable Approval Lock'}
          </button>
        </div>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-4">
        <div className="text-[11px] font-bold tracking-wide text-slate-500 uppercase">
          Immutable Audit Trail Preview
        </div>
        <div className="mt-2.5 space-y-2">
          {audits.map((a) => (
            <div
              key={a.id}
              className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-slate-200 bg-[#F6F8FC] px-3 py-2 font-mono text-xs"
            >
              <div className="flex items-center gap-2">
                <span className="rounded bg-[#3730A3] px-1.5 py-0.5 text-[10px] text-white">
                  {a.version}
                </span>
                <span className="font-semibold text-slate-900">{a.action}</span>
              </div>
              <span className="text-slate-500">
                {a.actor} · {a.time}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 5. Enterprise Real Estate Subscription Platform Demo                       */
/* -------------------------------------------------------------------------- */
const PLANS = [
  { id: 'starter', name: 'Starter', price: '₹2,999/mo', quota: 5, spotlights: 1 },
  { id: 'pro', name: 'Pro Agency', price: '₹7,999/mo', quota: 25, spotlights: 5 },
  { id: 'enterprise', name: 'Enterprise', price: '₹19,999/mo', quota: 100, spotlights: 20 },
];

function RealEstateDemo() {
  const [planId, setPlanId] = useState('pro');
  const [spotlightActive, setSpotlightActive] = useState(true);
  const activePlan = PLANS.find((p) => p.id === planId) ?? PLANS[1];

  return (
    <div className="space-y-4">
      <div className="grid gap-3 sm:grid-cols-3">
        {PLANS.map((plan) => {
          const selected = plan.id === planId;
          return (
            <button
              key={plan.id}
              type="button"
              onClick={() => setPlanId(plan.id)}
              className={`cursor-pointer rounded-xl border p-4 text-left transition-all ${
                selected
                  ? 'border-[#3730A3] bg-[#3730A3] text-white shadow-sm'
                  : 'border-slate-200 bg-[#F6F8FC] text-slate-900 hover:border-indigo-200'
              }`}
            >
              <div className="text-xs font-semibold uppercase opacity-80">{plan.name}</div>
              <div className="mt-1 text-lg font-bold">{plan.price}</div>
              <div className="mt-1.5 text-xs opacity-85">
                {plan.quota} Listings · {plan.spotlights}{' '}
                {plan.spotlights === 1 ? 'Spotlight Slot' : 'Spotlight Slots'}
              </div>
            </button>
          );
        })}
      </div>

      <div className="grid gap-4 lg:grid-cols-12">
        <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-[#F6F8FC] p-4 lg:col-span-5">
          <div>
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold tracking-wide text-[#3730A3] uppercase">
                Spotlight Listing Boost
              </span>
              <span
                className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                  spotlightActive
                    ? 'bg-emerald-100 text-emerald-800'
                    : 'bg-slate-200 text-slate-700'
                }`}
              >
                {spotlightActive ? 'Redis TTL Active' : 'Standard Rank'}
              </span>
            </div>
            <p className="mt-2 text-xs text-slate-600">
              Active Plan: <strong className="text-slate-900">{activePlan.name}</strong> ({activePlan.spotlights} spotlight slots available)
            </p>
          </div>

          <button
            type="button"
            onClick={() => setSpotlightActive((v) => !v)}
            className="mt-4 inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-[#3730A3] bg-white px-3.5 py-2 text-xs font-semibold text-[#3730A3] hover:bg-[#3730A3] hover:text-white"
          >
            <Sparkles className="h-3.5 w-3.5" />
            {spotlightActive ? 'Disable Spotlight Boost' : 'Enable Spotlight Boost'}
          </button>
        </div>

        <div className="rounded-xl border border-slate-200 bg-[#F6F8FC] p-4 font-mono text-xs text-slate-800 lg:col-span-7">
          <div className="flex items-center justify-between border-b border-slate-200 pb-2 text-[11px] text-slate-500">
            <span>Razorpay + MSG91 Webhook Stream</span>
            <span className="font-semibold text-[#059669]">VERIFIED</span>
          </div>
          <pre className="mt-2.5 overflow-x-auto leading-relaxed text-slate-800">
{`[Razorpay] event: subscription.charged | plan: ${activePlan.id.toUpperCase()} (${activePlan.price})
[HMAC-SHA256] signature_verified: true | idempotency_key: rzp_evt_98412
[Redis] SET spotlight:listing_402 "${spotlightActive ? 'ACTIVE' : 'INACTIVE'}" EX 2592000
[MSG91] SMS_DISPATCHED -> "Your ${activePlan.name} plan is active." (200 OK)`}
          </pre>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 6. Employee Management REST API Demo                                       */
/* -------------------------------------------------------------------------- */
interface ApiPreset {
  id: string;
  label: string;
  method: 'GET' | 'POST' | 'PUT' | 'DELETE';
  endpoint: string;
  status: string;
  requestBody?: string;
  responseBody: string;
  sqlTrace: string;
}

const API_PRESETS: ApiPreset[] = [
  {
    id: 'get-all',
    label: 'GET All Employees',
    method: 'GET',
    endpoint: '/api/v1/employees?department=AI',
    status: '200 OK',
    responseBody: `[
  { "id": 101, "name": "Aarav Mehta", "department": "AI", "email": "aarav@corp.in", "salary": 1650000 },
  { "id": 104, "name": "Ananya Verma", "department": "AI", "email": "ananya@corp.in", "salary": 1450000 }
]`,
    sqlTrace: 'SELECT e.id, e.department, e.email, e.name, e.salary FROM employees e WHERE e.department = ?',
  },
  {
    id: 'post-ok',
    label: 'POST Create (201)',
    method: 'POST',
    endpoint: '/api/v1/employees',
    status: '201 Created',
    requestBody: `{ "name": "Rohan Kulkarni", "department": "Backend", "email": "rohan@corp.in", "salary": 1320000 }`,
    responseBody: `{ "id": 105, "name": "Rohan Kulkarni", "department": "Backend", "email": "rohan@corp.in", "salary": 1320000 }`,
    sqlTrace: 'INSERT INTO employees (department, email, name, salary) VALUES (?, ?, ?, ?) RETURNING id',
  },
  {
    id: 'post-err',
    label: 'POST Validation (400)',
    method: 'POST',
    endpoint: '/api/v1/employees',
    status: '400 Bad Request',
    requestBody: `{ "name": "", "department": "Backend", "email": "invalid-email", "salary": -500 }`,
    responseBody: `{
  "status": 400,
  "error": "Validation Failed",
  "violations": [
    { "field": "name", "message": "must not be blank" },
    { "field": "email", "message": "must be a well-formed email address" },
    { "field": "salary", "message": "must be greater than 0" }
  ]
}`,
    sqlTrace: '-- Aborted at Controller DTO Validation (@Valid); 0 DB queries executed',
  },
  {
    id: 'put-ok',
    label: 'PUT Update (200)',
    method: 'PUT',
    endpoint: '/api/v1/employees/104',
    status: '200 OK',
    requestBody: `{ "name": "Ananya Verma", "department": "AI Platform", "email": "ananya@corp.in", "salary": 1580000 }`,
    responseBody: `{ "id": 104, "name": "Ananya Verma", "department": "AI Platform", "email": "ananya@corp.in", "salary": 1580000 }`,
    sqlTrace: 'UPDATE employees SET department=?, salary=? WHERE id=104',
  },
  {
    id: 'delete-ok',
    label: 'DELETE (204)',
    method: 'DELETE',
    endpoint: '/api/v1/employees/104',
    status: '204 No Content',
    responseBody: `// Empty body — Employee #104 removed from PostgreSQL`,
    sqlTrace: 'DELETE FROM employees WHERE id=104',
  },
];

function EmployeeApiDemo() {
  const [selectedId, setSelectedId] = useState(API_PRESETS[0].id);
  const preset = API_PRESETS.find((p) => p.id === selectedId) ?? API_PRESETS[0];

  const isError = preset.status.startsWith('4');

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {API_PRESETS.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => setSelectedId(p.id)}
            className={`cursor-pointer rounded-lg border px-3 py-1.5 font-mono text-xs font-semibold transition-colors ${
              p.id === preset.id
                ? 'border-[#3730A3] bg-[#3730A3] text-white'
                : 'border-slate-200 bg-[#F6F8FC] text-slate-700 hover:border-indigo-200'
            }`}
          >
            {p.label}
          </button>
        ))}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200 bg-[#F6F8FC] px-4 py-2.5 font-mono text-xs">
        <div>
          <span className="mr-2 rounded bg-[#3730A3] px-2 py-0.5 text-white">
            {preset.method}
          </span>
          <span className="font-semibold text-slate-900">{preset.endpoint}</span>
        </div>
        <span
          className={`rounded-full px-2.5 py-0.5 font-semibold ${
            isError ? 'bg-red-100 text-red-800' : 'bg-emerald-100 text-emerald-800'
          }`}
        >
          {preset.status}
        </span>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <div className="space-y-3">
          {preset.requestBody && (
            <div>
              <div className="text-[11px] font-bold tracking-wide text-slate-500 uppercase">
                Request JSON Payload
              </div>
              <pre className="mt-1.5 overflow-x-auto rounded-xl border border-slate-200 bg-[#F6F8FC] p-3.5 font-mono text-xs text-[#3730A3]">
                {preset.requestBody}
              </pre>
            </div>
          )}
          <div>
            <div className="text-[11px] font-bold tracking-wide text-slate-500 uppercase">
              Spring Data JPA / PostgreSQL Trace
            </div>
            <pre className="mt-1.5 overflow-x-auto rounded-xl border border-slate-200 bg-[#F6F8FC] p-3.5 font-mono text-xs text-slate-700">
              {preset.sqlTrace}
            </pre>
          </div>
        </div>

        <div>
          <div className="text-[11px] font-bold tracking-wide text-slate-500 uppercase">
            HTTP JSON Response
          </div>
          <pre
            className={`mt-1.5 overflow-x-auto rounded-xl border p-3.5 font-mono text-xs leading-relaxed ${
              isError
                ? 'border-rose-200 bg-rose-50/70 text-rose-900'
                : 'border-emerald-200 bg-emerald-50/60 text-emerald-950'
            }`}
          >
            {preset.responseBody}
          </pre>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Demo Dispatcher                                                            */
/* -------------------------------------------------------------------------- */
export function ProjectDemoRunner({ slug }: { slug: string }) {
  return (
    <div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-sm sm:p-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3.5">
        <div className="flex items-center gap-2">
          <Play className="h-4 w-4 text-[#059669]" />
          <h2 className="text-sm font-bold tracking-wide text-[#3730A3] uppercase">
            Live Interactive Preset Demo (Client-Side Simulation)
          </h2>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FDE68A] bg-[#FFFBEB] px-3 py-1 text-[11px] font-semibold text-[#B45309]">
          <Terminal className="h-3 w-3 shrink-0" />
          Client-side preset walkthrough — not connected to live production systems
        </span>
      </div>

      {slug === 'gst-rag' && <GstRagDemo />}
      {slug === 'nyayasetu' && <NyayaSetuDemo />}
      {slug === 'procurement' && <ProcurementDemo />}
      {slug === 'doc-vault' && <DocVaultDemo />}
      {slug === 'real-estate' && <RealEstateDemo />}
      {slug === 'employee-api' && <EmployeeApiDemo />}
    </div>
  );
}
