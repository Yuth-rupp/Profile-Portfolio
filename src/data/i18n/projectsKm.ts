import type { Project, ProjectMetric, PipelineStage } from "../projects/types";

export interface ProjectKmTranslation {
  subtitle: string;
  category: string;
  track: string;
  summary: string;
  problem: string;
  role?: string;
  solution?: string;
  architecture: string;
  results?: string;
  limitations?: string;
  whatILearned?: string;
  highlights: string[];
  metrics: ProjectMetric[];
  views: Record<string, { label: string; caption: string }>;
  pipelineStages?: PipelineStage[];
  realScreenshotCaptions?: Record<string, string>;
}

export const PROJECTS_KM: Record<string, ProjectKmTranslation> = {
  pypath: {
    subtitle: "កម្មវិធី IDE WebAssembly, Notebook Runner និង Spaced-Repetition PWA",
    category: "Full-Stack AI",
    track: "Full-Stack & AI",
    summary:
      "វេទិកាសិក្សា Python & AI ពីរភាសា (អង់គ្លេស/ខ្មែរ) ដំណើរការផ្ទាល់លើ Browser ដោយ Pyodide WebAssembly ក្នុង Web Worker ភ្ជាប់ជាមួយ Code IDE, Notebook Runner, Code Stepper, Variables Inspector, ប្រព័ន្ធទន្ទេញ SM-2, IndexedDB ក្រៅបណ្តាញ និង Gemini AI Tutor។",
    problem:
      "សិស្សទើបចាប់ផ្តើមរៀន Python ច្រើនជួបបញ្ហាការដំឡើងកម្មវិធីលើម៉ាស៊ីន ឯកសារ .ipynb រាយប៉ាយលើទូរស័ព្ទ/Telegram និងពិបាកផ្លាស់ប្តូររវាងការអានកាតទន្ទេញ និងការសរសេរកូដពិត។",
    role: "រចនា និងអភិវឌ្ឍ Progressive Web App (PWA) ទាំងមូល រួមមាន React + TypeScript Frontend, Pyodide WebAssembly ក្នុង Web Worker, Notebook Runner, ប្រព័ន្ធសិក្សា SM-2, ការផ្ទុក IndexedDB ក្រៅបណ្តាញ និង Gemini AI Tutor ពីរភាសា។",
    solution:
      "បង្កើតកម្មវិធីគេហទំព័រ PWA ដែលដំណើរការកូដ Python ផ្ទាល់ក្នុង Web Worker ដោយមិនបាច់ដំឡើង រក្សាទុកកូដ និងឯកសារ .ipynb លើ IndexedDB ព្រមទាំងបត់បែនរលូនទាំងលើកុំព្យូទ័រ និងទូរស័ព្ទ។",
    architecture:
      "អភិវឌ្ឍជា Local-First PWA (React, TypeScript, Vite, Tailwind CSS) ដោយដំណើរការ Pyodide WebAssembly ក្នុង Web Worker, រក្សាទុកទិន្នន័យលើ IndexedDB ជាមួយ JSON Backup/Restore និងភ្ជាប់ Gemini AI Tutor ពីរភាសា (EN/KH)។",
    results:
      "បានដាក់ឱ្យដំណើរការផ្ទាល់លើ Vercel ជាកម្មវិធី PWA ដែលអាចដំឡើងបាន និងដំណើរការកូដ Python ក្រៅបណ្តាញ ព្រមទាំងគាំទ្រភាសាខ្មែរ និងអង់គ្លេស។",
    limitations:
      "ការផ្ទុក Pyodide ដំបូងត្រូវការពេលបន្តិចនៅលើអ៊ីនធឺណិតយឺត ហើយកញ្ចប់បណ្ណាល័យ Python ធំៗមួយចំនួននៅមានដែនកំណត់នៅក្នុងបរិស្ថាន WebAssembly។",
    whatILearned:
      "ការបង្កើតផលិតផលអប់រំពីរភាសា និង Offline-First ទាមទារឱ្យយកចិត្តទុកដាក់លើការរៀបចំ Web Worker, ការផ្ទុក IndexedDB, អក្សរខ្មែរ និងភាពងាយស្រួលប្រើលើទូរស័ព្ទ។",
    highlights: [
      "ម៉ាស៊ីន Pyodide WebAssembly ក្នុង Web Worker ជាមួយ Code Stepper, Variables Inspector និងកាតលទ្ធផលច្បាស់លាស់។",
      "Code IDE និង Jupyter-style Notebook Runner ជាមួយ Smart Import សម្រាប់ឯកសារ .ipynb/.py។",
      "ប្រព័ន្ធទន្ទេញ SM-2 សម្រាប់កាតពាក្យ, កម្រងសំណួរ, សន្លឹកសង្ខេប, នាឡិការាប់ថយក្រោយប្រឡង និង Pomodoro។",
      "ជំនួយការ Gemini AI Python Tutor ពីរភាសា (EN + KH) ជាមួយការផ្ទុក IndexedDB ក្រៅបណ្តាញ និងដំឡើងជា PWA បាន។",
    ],
    metrics: [
      { label: "ម៉ាស៊ីនដំណើរការ", value: "100% Client WASM" },
      { label: "ក្បួនសិក្សា", value: "SM-2 Retention" },
      { label: "ការផ្ទុកទិន្នន័យ", value: "Offline IndexedDB" },
      { label: "ជំនួយការ AI", value: "EN/KH Gemini Tutor" },
    ],
    views: {
      "pypath-main": {
        label: "IDE & Stepper",
        caption: "កម្មវិធីសរសេរកូដ Pyodide WebAssembly ជាមួយ stdout console, Code Stepper និង Variables Inspector។",
      },
      "pypath-ui": {
        label: "Tutor ពីរភាសា & Sheets",
        caption: "ជំនួយការ Gemini AI Python Tutor ពីរភាសា ភ្ជាប់ជាមួយផ្ទាំងទូរស័ព្ទ, Smart Import និង Pomodoro។",
      },
      "pypath-chart": {
        label: "SM-2 & ការផ្ទុកទិន្នន័យ",
        caption: "កាលវិភាគទន្ទេញ SM-2, ទិន្នន័យកម្រងសំណួរ និងស្ថានភាពបម្រុងទុក IndexedDB ក្រៅបណ្តាញ។",
      },
    },
  },

  "cambodia-economic-trade": {
    subtitle: "ផ្ទាំងវិភាគសហគ្រាសតាមខេត្ត ២០២៤ & ពាណិជ្ជកម្មអន្តរជាតិ ២០២១–២០២៥",
    category: "វិទ្យាសាស្ត្រទិន្នន័យ",
    track: "ទិន្នន័យ & ML",
    summary:
      "ផ្ទាំងវិភាគសេដ្ឋកិច្ចអន្តរកម្ម សិក្សាពីសហគ្រាស និងផ្សារតាមខេត្តឆ្នាំ ២០២៤ រួមជាមួយលំហូរពាណិជ្ជកម្មអន្តរជាតិឆ្នាំ ២០២១–២០២៥ និងការត្រួតពិនិត្យគុណភាពទិន្នន័យស្វ័យប្រវត្តិ។",
    problem:
      "តារាង CSV សេដ្ឋកិច្ច និងគយផ្លូវការ ជារឿយៗមានជួរទទេនៅខាងក្រោម លេខទសភាគមិនស្មើគ្នា ទិន្នន័យផ្លូវការលាយបឋម និងភាពខុសគ្នាដោយការបង្គត់លេខ ដែលរំខានដល់ការរាយការណ៍។",
    architecture:
      "React + TypeScript + Recharts លើ Vite ភ្ជាប់ជាមួយម៉ាស៊ីនសម្អាត CSV ដោយ PapaParse (csvCleaner.ts) សម្រាប់បំបៅផ្ទាំងទិដ្ឋភាពទូទៅ ពាណិជ្ជកម្មអន្តរជាតិ ការបែងចែកតាមខេត្ត និងការពិនិត្យគុណភាពទិន្នន័យ។",
    highlights: [
      "ម៉ាស៊ីនសម្អាត CSV ផ្ទាល់លើ Browser លុបជួរទទេ សម្រួលទម្រង់លេខ និងរាយការណ៍បញ្ហារចនាសម្ព័ន្ធទិន្នន័យ។",
      "ផ្ទាំងវិភាគ ៤ ផ្នែក រួមមាន KPI សង្ខេប, ទិន្នន័យពាណិជ្ជកម្ម GDCE ប្រចាំខែ ១,២៦០ ជួរ (២០២១–២០២៥) និង ២៥ ខេត្ត-រាជធានី។",
      "បង្ហាញស្លាកប្រភពទិន្នន័យ Final ទល់នឹង Provisional និងកំណត់ត្រាផ្ទៀងផ្ទាត់ការបង្គត់លេខ។",
    ],
    metrics: [
      { label: "ទិន្នន័យខេត្ត", value: "២៥ ខេត្ត-រាជធានី (2024)" },
      { label: "ទិន្នន័យពាណិជ្ជកម្ម", value: "១,២៦០ ជួរប្រចាំខែ" },
      { label: "ដំណើរការទិន្នន័យ", value: "Client CSV Cleaner" },
      { label: "ផ្ទាំងវិភាគ", value: "៤ ផ្នែកម៉ូឌុល" },
    ],
    views: {
      "cambodia-main": {
        label: "ទិដ្ឋភាពទូទៅពាណិជ្ជកម្ម",
        caption: "លំហូរនាំចេញ-នាំចូលកម្ពុជាឆ្នាំ ២០២១–២០២៥ ជាមួយការតាមដានកំណែ Final ទល់នឹង Provisional។",
      },
      "cambodia-chart": {
        label: "សមាមាត្រតាមខេត្ត",
        caption: "ការប្រមូលផ្តុំសហគ្រាស និងផ្សារនៅទូទាំង ២៥ ខេត្ត-រាជធានី ពីទិន្នន័យ DataEF ២០២៤។",
      },
      "cambodia-ui": {
        label: "ពិនិត្យគុណភាពទិន្នន័យ",
        caption: "ការផ្ទៀងផ្ទាត់រចនាសម្ព័ន្ធ CSV, ការលុបជួរទទេ និងការផ្ទៀងផ្ទាត់ការបង្គត់លេខស្វ័យប្រវត្តិ។",
      },
    },
  },

  "floodpulse-ai": {
    subtitle: "ប្រព័ន្ធពិសោធន៍ហានិភ័យទឹកជំនន់ & សារជូនដំណឹងពីរភាសា",
    category: "ពិសោធន៍ & AI",
    track: "Full-Stack & AI",
    summary:
      "ប្រព័ន្ធពិសោធន៍ និងវិភាគហានិភ័យទឹកជំនន់ Full-Stack ដែលផ្សំទិន្នន័យទឹកហូរ Open-Meteo & GloFAS, FastAPI, Next.js និងបូតជូនដំណឹង Telegram ពីរភាសាស្វ័យប្រវត្តិ។",
    problem:
      "ការផ្លាស់ប្តូរអាកាសធាតុមូសុងរហ័ស ទាមទារឱ្យមានការវាយតម្លៃភាពមិនប្រក្រតីពីច្រើនប្រភព និងការផ្ញើសារជូនដំណឹងជាភាសាខ្មែរ/អង់គ្លេសភ្លាមៗ ជំនួសឱ្យការតាមដានដោយដៃយឺតយ៉ាវ។",
    architecture:
      "ម៉ាស៊ីន FastAPI Python ទាញទិន្នន័យ Open-Meteo, ECMWF GloFAS និងស្ថានីយវាស់ទឹកចូលទៅ SQLite (floodpulse.db) ដើម្បីបំបៅផ្ទាំង Next.js លើ Vercel និងបូត Telegram ស្វ័យប្រវត្តិ។",
    highlights: [
      "បញ្ចូលទិន្នន័យទឹកភ្លៀង Open-Meteo, ទឹកហូរ ECMWF GloFAS និងកម្ពស់ទឹកស្ថានីយ ទៅជាសន្ទស្សន៍ហានិភ័យ 0–100។",
      "បណ្តាញផ្ញើសារជូនដំណឹង Telegram ពីរភាសា (អង់គ្លេស & ខ្មែរ) ស្វ័យប្រវត្តិ ពេលស្ថានីយលើសកម្រិតប្រកាសអាសន្ន។",
      "កត់ត្រាទិន្នន័យស្ថានីយក្នុង SQLite និងបង្ហាញលើផ្ទាំងផែនទី Next.js ដាក់ផ្សាយផ្ទាល់លើ Vercel។",
    ],
    metrics: [
      { label: "កម្មវិធីផ្ទាល់", value: "ដាក់ផ្សាយលើ Vercel" },
      { label: "អាកាសធាតុ & ទឹកជំនន់", value: "Open-Meteo + GloFAS" },
      { label: "បូតជូនដំណឹង", value: "Telegram ពីរភាសា" },
      { label: "ម៉ាស៊ីនហានិភ័យ", value: "FastAPI + SQLite" },
    ],
    views: {
      "floodpulse-main": {
        label: "ផែនទីហានិភ័យអាងទន្លេ",
        caption: "ផ្ទាំងហានិភ័យជលសាស្ត្ររួមនៅបាត់ដំបង ភ្នំពេញ កណ្តាល និងកំពង់ចាម។",
      },
      "floodpulse-chart": {
        label: "ទឹកហូរ ៧២ ម៉ោង",
        caption: "ការព្យាករណ៍ទឹកភ្លៀង និងកម្ពស់ទឹករយៈពេលខ្លីប្រៀបធៀបនឹងកម្រិតប្រកាសអាសន្ន 8.0m។",
      },
      "floodpulse-bot": {
        label: "បូតពីរភាសា",
        caption: "ការផ្ញើសារជូនដំណឹងទឹកជំនន់ស្វ័យប្រវត្តិជាភាសាអង់គ្លេស និងខ្មែរ ដែលកត់ត្រាចូល SQLite។",
      },
    },
  },

  "redsky-86": {
    subtitle: "ប្រព័ន្ធព្យាករណ៍ទិន្នផលកសិកម្ម និងលំហូរសាច់ប្រាក់ដោយ Machine Learning",
    category: "Machine Learning",
    track: "ទិន្នន័យ & ML",
    summary:
      "ប្រព័ន្ធព្យាករណ៍ទិន្នផលដំណាំ និងការវិភាគលំហូរសាច់ប្រាក់ ដែលសម្រេចបាន Ridge R² 0.8914 (RMSE 3.7583 kg) ភ្ជាប់ជាមួយការតេស្តស្វ័យប្រវត្តិ Pytest 9/9, FastAPI និង Streamlit។",
    problem:
      "កសិករ និងអាជីវកម្មកសិកម្ម ត្រូវការការព្យាករណ៍ទិន្នផលមុនពេលប្រមូលផល និងការប៉ាន់ស្មានចំណូល-ចំណាយតាមដីឡូត៍ ជំនួសឱ្យការស្មានដោយអារម្មណ៍។",
    architecture:
      "ហ្វឹកហាត់ និងប្រៀបធៀបម៉ូដែល ៥ ប្រភេទ (Ridge, Linear Regression, Random Forest, Gradient Boosting និង XGBoost) បម្រើតាមរយៈ FastAPI Backend ទៅកាន់ផ្ទាំង Streamlit ដែលផ្ទៀងផ្ទាត់ដោយ Pytest ៩ ករណី។",
    highlights: [
      "ប្រៀបធៀបម៉ូដែល Regression ៥ ប្រភេទលើទិន្នន័យកសិកម្មជាក់ស្តែង ដោយជ្រើសរើស Ridge Regression ដែលមាន R² 0.8914 និង RMSE 3.7583 kg។",
      "បំបែក FastAPI Microservice ដើម្បីបម្លែងទិន្នផលព្យាករណ៍ទៅជាចំណូលសរុប និងលំហូរសាច់ប្រាក់សុទ្ធតាមតំបន់ដាំដុះ។",
      "ផ្ទៀងផ្ទាត់ភាពត្រឹមត្រូវនៃ API និងករណីគែមដោយឈុតតេស្តស្វ័យប្រវត្តិ Pytest ជាប់ 9/9។",
    ],
    metrics: [
      { label: "ម៉ូដែលល្អបំផុត (Ridge)", value: "R² 0.8914" },
      { label: "កម្រិតកំហុស RMSE", value: "3.7583 kg" },
      { label: "ការតេស្តស្វ័យប្រវត្តិ", value: "9 / 9 Pytest ជាប់" },
      { label: "ប្រព័ន្ធ", value: "FastAPI + Streamlit" },
    ],
    views: {
      "redsky-main": {
        label: "ក្រាហ្វព្យាករណ៍ទិន្នផល",
        caption: "ការប្រៀបធៀបទិន្នផលជាក់ស្តែង និងទិន្នផលព្យាករណ៍តាមឡូត៍ដាំដុះជាមួយដែន ±1 RMSE។",
      },
      "redsky-bench": {
        label: "ការប្រៀបធៀប ៥ ម៉ូដែល",
        caption: "ការប្រៀបធៀបតម្លៃ R² រវាង Ridge, Linear Regression, Gradient Boosting និង XGBoost។",
      },
      "redsky-api": {
        label: "FastAPI លំហូរសាច់ប្រាក់",
        caption: "API ព្យាករណ៍ល្បឿនលឿនសម្រាប់គណនាទិន្នផល និងចំណូលសុទ្ធតាមឡូត៍។",
      },
    },
  },

  "online-exam": {
    subtitle: "ប្រព័ន្ធប្រឡងអនឡាញ ៤ តួនាទី (RBAC) ជាមួយ Laravel 12 & MySQL",
    category: "Full-Stack Web",
    track: "Full-Stack & AI",
    summary:
      "ប្រព័ន្ធប្រឡងអនឡាញ Laravel 12 & MySQL ដែលមានតួនាទី ៤ ដាច់ដោយឡែក (Admin, គ្រូបង្រៀន, អនុរក្ស និងសិស្ស) ជាមួយម៉ោងកំណត់ផ្ទៀងផ្ទាត់ពីម៉ាស៊ីនមេ និងការតាមដានសុចរិតភាពប្រឡងផ្ទាល់។",
    problem:
      "ការប្រឡងឌីជីថលនៅសាកលវិទ្យាល័យ ត្រូវការការបែងចែកសិទ្ធិតឹងរ៉ឹង ម៉ោងរាប់ថយក្រោយដែលមិនអាចក្លែងបន្លំបាន និងការកត់ត្រាការប្តូរផ្ទាំងកម្មវិធីភ្លាមៗ។",
    architecture:
      "អភិវឌ្ឍដោយ Laravel 12 (PHP 8.2/8.5) ជាមួយរចនាសម្ព័ន្ធមូលដ្ឋានទិន្នន័យ MySQL មានរបៀប, Middleware បែងចែកសិទ្ធិ ៤ តួនាទី និងការដាក់ផ្សាយលើ Cloud។",
    highlights: [
      "ប្រព័ន្ធ RBAC Middleware បែងចែកសិទ្ធិយ៉ាងតឹងរ៉ឹងរវាង Admin, គ្រូបង្រៀន, អនុរក្ស និងសិស្ស។",
      "ម៉ោងប្រឡងគ្រប់គ្រងពីម៉ាស៊ីនមេផ្ទាល់ និងកត់ត្រាសកម្មភាពប្តូរ Tab ឬចាកចេញពីផ្ទាំងប្រឡងចូលក្នុង MySQL 8។",
      "ដំណើរការដំឡើង CI/CD, Database Migrations និងគេហទំព័រសាកល្បងផ្ទាល់លើ Vercel។",
    ],
    metrics: [
      { label: "ស្ថាបត្យកម្មសិទ្ធិ", value: "៤ តួនាទីដាច់ដោយឡែក" },
      { label: "Backend", value: "Laravel 12 / PHP 8.5" },
      { label: "ការសាកល្បង", value: "Vercel Hosted" },
      { label: "សុចរិតភាពប្រឡង", value: "តាមដានផ្ទាល់" },
    ],
    views: {
      "exam-main": {
        label: "ប្រព័ន្ធ ៤ តួនាទី RBAC",
        caption: "ផ្ទាំងគ្រប់គ្រងដាច់ដោយឡែកសម្រាប់ Admin, គ្រូបង្រៀន, អនុរក្ស និងសិស្ស។",
      },
      "exam-chart": {
        label: "ប្រតិបត្តិការម៉ាស៊ីនមេ & DB",
        caption: "លំហូរសំណើ PHP 8.5 និងប្រតិបត្តិការទិន្នន័យ MySQL 8។",
      },
      "exam-ui": {
        label: "ប្រព័ន្ធអនុរក្សត្រួតពិនិត្យ",
        caption: "ការគ្រប់គ្រងម៉ោងប្រឡងពីម៉ាស៊ីនមេ និងការកត់ត្រាការប្តូរផ្ទាំងប្រឡង។",
      },
    },
    pipelineStages: [
      {
        stage: "01 · RBAC Middleware",
        headline: "ការបែងចែកសិទ្ធិ ៤ តួនាទី",
        detail:
          "បំបែកផ្លូវចូលប្រើប្រាស់របស់ Admin, គ្រូបង្រៀន, អនុរក្ស និងសិស្សយ៉ាងតឹងរ៉ឹងតាមរយៈ Laravel Authorization Gates។",
        sampleOutput:
          "AUTH_GUARD: role=PROCTOR · permissions=[monitor_live, flag_event, lock_session]",
      },
      {
        stage: "02 · Proctor Guard",
        headline: "ការការពារម៉ោង និងការប្តូរ Tab",
        detail:
          "តាមដានរយៈពេលប្រឡងពីម៉ាស៊ីនមេ និងកត់ត្រាសកម្មភាពចាកចេញពីផ្ទាំងប្រឡងចូល MySQL ភ្លាមៗ។",
        sampleOutput:
          '{ "exam_id": 42, "student": "S-109", "tab_switches": 1, "remaining": "28:14" }',
      },
      {
        stage: "03 · Cloud Ops",
        headline: "ការដាក់ផ្សាយលើ Cloud",
        detail:
          "ដំណើរការ Migrations ស្វ័យប្រវត្តិ និងគេហទំព័រសាកល្បងផ្ទាល់នៅលើ Vercel។",
        sampleOutput:
          "DEPLOY_STATUS: healthy · PHP 8.5 · MySQL 8 schema synced",
      },
    ],
  },

  "silver-shield": {
    subtitle: "ជំនួយការ AI ការពារការឆបោកសម្រាប់មនុស្សចាស់ (Flutter Prototype)",
    category: "ទូរស័ព្ទ & AI",
    track: "Full-Stack & AI",
    summary:
      "គំនិត និងកម្មវិធីទូរស័ព្ទ Flutter សម្រាប់ការពារមនុស្សចាស់ពីការហៅទូរស័ព្ទឆបោក សារ SMS ក្លែងបន្លំ និងការលួចលេខកូដ OTP ដោយមានប៊ូតុងហៅសាច់ញាតិជួយផ្ទៀងផ្ទាត់ភ្លាមៗ។",
    problem:
      "មនុស្សចាស់កំពុងប្រឈមនឹងការហៅឆបោក និងការបន្លំយកលេខ OTP កាន់តែច្រើន ខណៈកម្មវិធីសុវត្ថិភាពទូទៅមានពាក្យបច្ចេកទេសស្មុគស្មាញ និងពិបាកប្រើ។",
    architecture:
      "ផ្សំការវាយតម្លៃសញ្ញាបន្ទាន់ និងការក្លែងបន្លំភ្លាមៗ ជាមួយផ្ទាំងព្រមាន Flutter ដែលមានអក្សរធំច្បាស់ គ្មានពាក្យបច្ចេកទេសស្មុគស្មាញ និងប៊ូតុងទាក់ទងសាច់ញាតិដោយចុចតែម្តង។",
    highlights: [
      "គំរូវាយតម្លៃហានិភ័យពហុប៉ុស្តិ៍ ដោយថ្លឹងទម្ងន់លើការបង្ខំបន្ទាន់ ការសុំលេខ OTP ធនាគារ ការផ្ទេរប្រាក់ និងតំណភ្ជាប់ក្លែងក្លាយ។",
      "ផ្ទាំងព្រមាន Flutter ដែលមានកម្រិតពណ៌ច្បាស់ខ្លាំង និងអក្សរធំ រចនាឡើងជាពិសេសសម្រាប់មនុស្សចាស់ងាយអានពេលកំពុងភ័យស្លន់ស្លោ។",
      "លំហូរហៅសាច់ញាតិជួយផ្ទៀងផ្ទាត់ដោយចុចតែម្តង ដើម្បីទប់ស្កាត់ការផ្ទេរប្រាក់មុនពេលបាត់បង់។",
    ],
    metrics: [
      { label: "អ្នកប្រើគោលដៅ", value: "ការពារមនុស្សចាស់" },
      { label: "វេទិកា", value: "Flutter AI Prototype" },
      { label: "ការប្រកួត", value: "Group 15 Innovation" },
      { label: "ចំណុចផ្តោត", value: "ទំនុកចិត្ត & UX ងាយស្រួល" },
    ],
    views: {
      "shield-main": {
        label: "ស្ថាបត្យកម្មការពារ",
        caption: "ប្រព័ន្ធការពារ ៤ សសរស្តម្ភ៖ ការហៅឆបោក សារ OTP ផ្ទាំងងាយស្រួលសម្រាប់មនុស្សចាស់ និងការជូនដំណឹងគ្រួសារ។",
      },
      "shield-chart": {
        label: "ទម្ងន់សញ្ញាហានិភ័យ",
        caption: "ការថ្លឹងទម្ងន់ហានិភ័យលើការសុំលេខ OTP ការបង្ខំផ្ទេរប្រាក់ និងតំណភ្ជាប់ក្លែងបន្លំ។",
      },
      "shield-ui": {
        label: "ផ្ទាំងព្រមានមនុស្សចាស់",
        caption: "កាតព្រមានពណ៌ច្បាស់ខ្លាំង ជាមួយភាសាសាមញ្ញ និងប៊ូតុងហៅសាច់ញាតិដោយចុចតែម្តង។",
      },
    },
    pipelineStages: [
      {
        stage: "01 · Signal Capture",
        headline: "ការត្រួតពិនិត្យសារ ការហៅ និងតំណភ្ជាប់",
        detail:
          "រកឃើញភាពបន្ទាន់ក្លែងក្លាយ ការបន្លំសុំលេខ OTP ធនាគារ និងតំណភ្ជាប់គួរឱ្យសង្ស័យភ្លាមៗ។",
        sampleOutput:
          '{ "channel": "SMS", "urgency_score": 0.91, "impersonation": "BANK_OTP" }',
      },
      {
        stage: "02 · Risk Classification",
        headline: "សារព្រមានសាមញ្ញសម្រាប់មនុស្សចាស់",
        detail:
          "បម្លែងលទ្ធផលហានិភ័យទៅជាសារព្រមានច្បាស់លាស់ គ្មានពាក្យបច្ចេកទេសស្មុគស្មាញ។",
        sampleOutput:
          '{ "verdict": "HIGH_RISK_SCAM", "severity": "HIGH", "action": "BLOCK_AND_WARN" }',
      },
      {
        stage: "03 · Family Escalation",
        headline: "ជូនដំណឹងសាច់ញាតិដោយចុចតែម្តង",
        detail:
          "ជូនដំណឹងដល់សមាជិកគ្រួសារភ្លាមៗ ដើម្បីការពារកុំឱ្យមានការផ្ទេរប្រាក់ដោយគ្មានការផ្ទៀងផ្ទាត់។",
        sampleOutput:
          "[GUARDIAN ALERT] Potential OTP phishing blocked · 1-tap verification dispatched",
      },
    ],
  },

  "traffic-intel": {
    subtitle: "ប្រព័ន្ធវិភាគការកកស្ទះចរាចរណ៍ភ្នំពេញ ជាមួយ Next.js 15",
    category: "វិភាគទិន្នន័យគេហទំព័រ",
    track: "ទិន្នន័យ & ML",
    summary:
      "វេទិកាវិភាគចរាចរណ៍ទីក្រុង និងខ្សែផ្លូវធំៗនៅភ្នំពេញ ដែលបង្កើតដោយ Next.js 15 និង Tailwind CSS ដោយភ្ជាប់ទិន្នន័យកកស្ទះតាមផ្លូវជាមួយការស្រាវជ្រាវម៉ូដែល ANN។",
    problem:
      "អ្នកធ្វើដំណើរ និងអ្នកវិភាគទីក្រុង ខ្វះផ្ទាំងរូបភាពរួមមួយដែលបង្ហាញចំណុចកកស្ទះម៉ោងមមាញឹកតាមមហាវិថីសំខាន់ៗកណ្តាលរាជធានីភ្នំពេញ។",
    architecture:
      "អភិវឌ្ឍដោយ Next.js 15 និង Tailwind CSS ជាមួយរចនាសម្ព័ន្ធទិន្នន័យផ្លូវថ្នល់ដែលរចនាឡើងសម្រាប់ភ្ជាប់ជាមួយម៉ូដែល Artificial Neural Network (ANN) វិភាគកម្រិតកកស្ទះ។",
    highlights: [
      "គូសបណ្តាញក្រាហ្វមហាវិថីសំខាន់ៗរួមមាន ព្រះមុនីវង្ស សហព័ន្ធរុស្ស៊ី ព្រះនរោត្តម ម៉ៅសេទុង និងមាត់ទន្លេ។",
      "ការស្រាវជ្រាវម៉ូដែល ANN ដើម្បីប៉ាន់ស្មានកម្រិតកកស្ទះរយៈពេល ៣០ នាទី ក្នុងម៉ោងមមាញឹក 08:00 និង 17:30។",
      "ផ្ទាំង Next.js 15 + TypeScript ដំណើរការរលូន 60fps បង្ហាញល្បឿន និងសន្ទស្សន៍កកស្ទះតាមខ្សែផ្លូវ។",
    ],
    metrics: [
      { label: "វិស័យ", value: "ចរាចរណ៍ទីក្រុង" },
      { label: "ការស្រាវជ្រាវ ML", value: "ម៉ូដែល ANN" },
      { label: "Frontend", value: "Next.js 15 + Tailwind" },
      { label: "វិសាលភាព", value: "៩ ចំណុចផ្លូវសំខាន់" },
    ],
    views: {
      "traffic-main": {
        label: "ក្រាហ្វខ្សែផ្លូវសំខាន់",
        caption: "ក្រាហ្វផ្លូវមេនៅភ្នំពេញ ដែលបង្ហាញចំណុចកកស្ទះក្នុងម៉ោងមមាញឹក។",
      },
      "traffic-chart": {
        label: "ខ្សែកោងកកស្ទះ ២៤ ម៉ោង",
        caption: "ខ្សែកោងការកកស្ទះប្រចាំថ្ងៃបង្ហាញពីការកើនឡើងពេលព្រឹក និងពេលល្ងាច។",
      },
      "traffic-ui": {
        label: "តារាងស្ថានភាពផ្លូវផ្ទាល់",
        caption: "កាតបង្ហាញល្បឿន និងស្ថានភាពចរាចរណ៍តាមមហាវិថីសម្រាប់ស្កេនមើលរហ័ស។",
      },
    },
    pipelineStages: [
      {
        stage: "01 · Corridor Ingestion",
        headline: "ការតាមដានដង់ស៊ីតេផ្លូវមេ",
        detail:
          "តាមដានល្បឿន និងចំណុចកកស្ទះតាមមហាវិថីព្រះមុនីវង្ស សហព័ន្ធរុស្ស៊ី និងព្រះនរោត្តម។",
        sampleOutput:
          '{ "corridor": "Monivong Blvd", "avg_speed_kmh": 14.2, "status": "HEAVY" }',
      },
      {
        stage: "02 · ANN Inference",
        headline: "ការព្យាករណ៍កកស្ទះ ៣០ នាទី",
        detail:
          "ស្រទាប់ម៉ូដែល Neural ប៉ាន់ស្មានការរាលដាលនៃការកកស្ទះនៅផ្លូវបំបែកជិតខាង។",
        sampleOutput:
          '{ "congestion_index": 0.84, "eta_delay_min": "+19m", "trend": "RISING" }',
      },
      {
        stage: "03 · Dashboard UI",
        headline: "ផ្ទាំងពិនិត្យស្ថានភាពផ្លូវ",
        detail:
          "បង្ហាញកាតស្ថានភាពផ្លូវ និងសញ្ញាចំណុចកកស្ទះក្នុងផ្ទាំង Next.js រហ័ស និងច្បាស់លាស់។",
        sampleOutput:
          "UI_READY: 9 arterial nodes · 10 weighted corridors · 60fps mobile/desktop",
      },
    ],
  },

  "beijing-air-quality": {
    subtitle: "ការព្យាករណ៍កំហាប់ធូលី PM2.5 នៅ ១២ ស្ថានីយក្រុងប៉េកាំង (RF vs. LSTM)",
    category: "វិទ្យាសាស្ត្រទិន្នន័យ & ML",
    track: "ទិន្នន័យ & ML",
    summary:
      "ដំណើរការព្យាករណ៍ PM2.5 ពេញលេញលើ ១២ ស្ថានីយនៅក្រុងប៉េកាំង ដោយប្រៀបធៀបម៉ូដែល Random Forest និង LSTM ភ្ជាប់ជាមួយកម្មវិធីគេហទំព័រអន្តរកម្មដែលគាំទ្រការព្យាករណ៍តាមសេណារីយ៉ូ ការផ្ទុកឯកសារ CSV ការចាក់ឡើងវិញប្រវត្តិស្ថានីយ និងការតេស្ត GitHub Actions CI។",
    problem:
      "ការគ្រប់គ្រងគុណភាពខ្យល់ក្នុងទីក្រុងលើបណ្តាញពហុស្ថានីយដូចក្រុងប៉េកាំង ទាមទារឱ្យយល់ទាំងទំនាក់ទំនងអាកាសធាតុស្មុគស្មាញ និងភាពបន្តនៃអ័ព្ទធូលីតាមរដូវ ព្រមទាំងប្រែក្លាយលទ្ធផលស្រាវជ្រាវទៅជាឧបករណ៍គេហទំព័រដែលងាយសាកល្បង។",
    role: "រចនា និងបង្កើតប្រព័ន្ធវិទ្យាសាស្ត្រទិន្នន័យទាំងមូល Notebook ប្រៀបធៀបម៉ូដែល (`Beijing_Air_Quality_Prediction_RF_vs_LSTM.ipynb`) ក្រាហ្វវាយតម្លៃ ១៨ ផ្ទាំង កម្មវិធីគេហទំព័រ React/TypeScript + Express ជំនួយការ Gemini និងឈុតតេស្តស្វ័យប្រវត្តិ CI។",
    solution:
      "រួមបញ្ចូលដំណើរការប្រៀបធៀបម៉ូដែល Random Forest ទល់នឹង LSTM ជាមួយកម្មវិធីគេហទំព័រ ៦ ទំព័រ (`Overview`, `Dashboard`, `Models`, `Predict`, `Stations`, `About`) ដែលអាចព្យាករណ៍សេណារីយ៉ូ ផ្ទុកឯកសារ CSV ច្រើនជួរ ពិនិត្យកត្តាប៉ះពាល់ និងចាក់ប្រវត្តិស្ថានីយឡើងវិញ។",
    architecture:
      "ប្រើ Python (`TensorFlow/Keras` និង `Scikit-learn`) បង្កើតក្រាហ្វវិភាគ ១៨ ផ្ទាំង (STL decomposition, seasonality, correlation, residuals, feature importance, LSTM learning curves និង AQI confusion matrices) បម្រើតាម React + TypeScript + Vite និង Express API ដែលមាន Rate-Limiting ជំនួយការ Gemini, Fallback ក្នុង Browser សម្រាប់ Vercel និងឈុតតេស្ត CI ៤ ប្រភេទ (`api`, `aqi`, `replay`, `validation`)។",
    results:
      "ផ្តល់នូវប្រព័ន្ធប្រៀបធៀបម៉ូដែលលើ ១២ ស្ថានីយ រវាង Random Forest និង LSTM តាមរដូវកាល រយៈពេលព្យាករណ៍ និងកម្រិត AQI ព្រមជាមួយគេហទំព័រផ្ទាល់ដែលបានផ្ទៀងផ្ទាត់ដោយការតេស្តស្វ័យប្រវត្តិជាប្រចាំ។ តួលេខវាយតម្លៃលម្អិតនឹងត្រូវភ្ជាប់ផ្ទាល់ពី `modelResults.json`។",
    limitations:
      "ការព្យាករណ៍អ័ព្ទធូលីច្រើនម៉ោងនៅតែរងឥទ្ធិពលពីការផ្លាស់ប្តូរទិសដៅខ្យល់ភ្លាមៗ និងការកើនឡើងការបំភាយក្រៅគំរូប្រវត្តិសាស្ត្រ ហើយការព្យាករណ៍ផ្ទាល់អាចប្តូរទៅប្រើតក្កវិជ្ជា Fallback ក្នុង Browser ពេលម៉ាស៊ីនមេជាប់ដែនកំណត់។",
    whatILearned:
      "ការយកម៉ូដែល ML ចេញពី Notebook មកប្រើជាក់ស្តែង ទាមទារទាំងការវិភាគកំហុសឱ្យស៊ីជម្រៅ (residuals, horizon decay, regime errors) និងភាពរឹងមាំផ្នែកវិស្វកម្ម ដូចជាការត្រួតពិនិត្យទិន្នន័យបញ្ចូល ការការពារ Rate-Limit និងការតេស្តស្វ័យប្រវត្តិ។",
    highlights: [
      "ប្រៀបធៀប Random Forest និង LSTM លើ ១២ ស្ថានីយនៅក្រុងប៉េកាំង ជាមួយក្រាហ្វវិភាគ ១៨ ផ្ទាំង (STL, រដូវកាល, correlation, residuals, feature importance, LSTM curves និង AQI matrices)។",
      "អភិវឌ្ឍកម្មវិធីគេហទំព័រ ៦ ផ្នែកដែលគាំទ្រការព្យាករណ៍តាមសេណារីយ៉ូ ការផ្ទុក CSV ពហុជួរ ការចាក់ប្រវត្តិស្ថានីយ និងការវិភាគកំហុសតាមរយៈពេល។",
      "បង្កើនភាពរឹងមាំលើ Vercel ដោយមាន Client Fallback, Express API មាន Rate-Limit ជំនួយការ Gemini និងឈុតតេស្ត CI ៤ ប្រភេទលើ GitHub Actions។",
    ],
    metrics: [
      { label: "បណ្តាញតាមដាន", value: "១២ ស្ថានីយប៉េកាំង" },
      { label: "ការប្រៀបធៀបម៉ូដែល", value: "RF vs. LSTM" },
      { label: "ឈុតក្រាហ្វវិភាគ", value: "១៨ ក្រាហ្វវាយតម្លៃ" },
      { label: "ការតេស្ត CI", value: "៤ ឈុតស្វ័យប្រវត្តិ" },
    ],
    views: {
      "beijing-main": {
        label: "ស្ថានីយ និងផែនទីអ័ព្ទធូលី",
        caption: "ទិដ្ឋភាពទូទៅ AQI លើ ១២ ស្ថានីយនៅប៉េកាំង ជាមួយការចាក់ប្រវត្តិស្ថានីយឡើងវិញ។",
      },
      "beijing-models": {
        label: "ការវិភាគ RF vs. LSTM",
        caption: "ការប្រៀបធៀបលក្ខណៈសំខាន់ៗ ការធ្លាក់ចុះតាមរយៈពេលព្យាករណ៍ និងកំហុសតាមស្ថានភាពអាកាសធាតុ។",
      },
      "beijing-predict": {
        label: "ព្យាករណ៍សេណារីយ៉ូ & CSV",
        caption: "ការបញ្ចូលតម្លៃអាកាសធាតុ ការផ្ទុកឯកសារ CSV ការបែងចែកកត្តាប៉ះពាល់ និងស្ថានភាព Fallback។",
      },
    },
    pipelineStages: [
      {
        stage: "01 · Multi-Station EDA",
        headline: "ការវិភាគ ១២ ស្ថានីយ និង STL",
        detail:
          "វិភាគ STL decomposition លំនាំតាមរដូវ និងទំនាក់ទំនងអាកាសធាតុលើទាំង ១២ ស្ថានីយនៅប៉េកាំង។",
        sampleOutput:
          "NOTEBOOK: Beijing_Air_Quality_Prediction_RF_vs_LSTM.ipynb · 18 plots generated",
      },
      {
        stage: "02 · Model Comparison",
        headline: "ការវាយតម្លៃ Random Forest ទល់នឹង LSTM",
        detail:
          "ប្រៀបធៀបសារៈសំខាន់នៃអថេរ Random Forest ជាមួយខ្សែកោងរៀន LSTM និងតារាង AQI Confusion Matrix។",
        sampleOutput:
          "MODELS: RandomForest & Keras LSTM evaluated across seasonal regimes",
      },
      {
        stage: "03 · Full-Stack Delivery",
        headline: "កម្មវិធីអន្តរកម្ម Fallback & តេស្ត CI",
        detail:
          "ផ្តល់សេវាព្យាករណ៍តាមសេណារីយ៉ូ ការផ្ទុក CSV ប្រវត្តិស្ថានីយ និងជំនួយការ Gemini ផ្ទៀងផ្ទាត់ដោយ ៤ ឈុតតេស្ត CI។",
        sampleOutput:
          "CI_CHECKS: api · aqi · replay · validation · Vercel local fallback ready",
      },
    ],
  },

  "course-of-angkor": {
    subtitle: "គេហទំព័រនិទានប្រវត្តិសាស្ត្រចក្រភពខ្មែរតាមចលនា Scroll",
    category: "គេហទំព័រអន្តរកម្ម",
    track: "Full-Stack & AI",
    summary:
      "បទពិសោធន៍គេហទំព័រនិទានប្រវត្តិសាស្ត្រតាមចលនា Scroll ដែលរៀបរាប់អំពីមរតកស្ថាបត្យកម្ម និងវប្បធម៌នៃចក្រភពអង្គរ (គ.ស. ៨០២–១៤៣១) បង្កើតដោយ Vite។",
    problem:
      "អត្ថបទប្រវត្តិសាស្ត្រធម្មតាមិនអាចបង្ហាញពីទំហំស្ថាបត្យកម្ម លំហូរពេលវេលា និងជម្រៅសិល្បៈបានល្អលើកុំព្យូទ័រ និងទូរស័ព្ទទំនើបឡើយ។",
    architecture:
      "អភិវឌ្ឍដោយ Vite + TypeScript ស្រាល និងរហ័ស ដែលភ្ជាប់វឌ្ឍនភាព Scroll ជាមួយការប្តូរជំពូកប្រវត្តិសាស្ត្រ រូបភាព WebP និងចលនា 60fps លើ GPU។",
    highlights: [
      "ចលនាផ្លាស់ប្តូរជំពូកតាមការរំកិលអេក្រង់ 60fps ទាំងលើកុំព្យូទ័រ និងទូរស័ព្ទ។",
      "ផ្សំរូបភាពស្ថាបត្យកម្មអង្គរជាមួយអក្សរពន្យល់ស្អាត និងងាយអាន។",
      "ស្ថាបត្យកម្ម Vite ស្រាល ផ្តោតលើល្បឿនផ្ទុករហ័ស និងការអូសរលូនលើទូរស័ព្ទ។",
    ],
    metrics: [
      { label: "សម័យកាល", value: "៨០២–១៤៣១ គ.ស." },
      { label: "បច្ចេកវិទ្យា", value: "Vite Scroll Web" },
      { label: "ល្បឿនចលនា", value: "60fps GPU" },
      { label: "ទម្រង់", value: "អត្ថបទអន្តរកម្ម" },
    ],
    views: {
      "lab-angkor": {
        label: "ជំពូកប្រវត្តិសាស្ត្រអង្គរ",
        caption: "ការរៀបចំឆាកប្រវត្តិសាស្ត្រតាមចលនា Scroll បង្ហាញពីសម័យកាលស្ថាបត្យកម្មអង្គរ។",
      },
    },
    pipelineStages: [
      {
        stage: "01 · Scroll Engine",
        headline: "ចលនាផ្លាស់ប្តូរជំពូកតាម Scroll",
        detail: "ភ្ជាប់ទីតាំងរំកិលអេក្រង់ទៅនឹងចលនាជំពូកប្រវត្តិសាស្ត្រក្នុងល្បឿន 60fps។",
        sampleOutput:
          '{ "era": "Angkor Wat · 1113 CE", "progress": 0.64, "fps": 60 }',
      },
      {
        stage: "02 · Visual Staging",
        headline: "ការរៀបចំសិល្បៈរូបភាព",
        detail: "ផ្សំរូបភាពគំនូរអង្គរគុណភាពខ្ពស់ជាមួយអត្ថបទពន្យល់យ៉ាងច្បាស់លាស់។",
        sampleOutput:
          "ASSETS_LOADED: angkor-1..3.webp decoded · smooth mobile scroll",
      },
    ],
  },
};

export interface SecondaryLabKm {
  category: string;
  subtitle: string;
  summary: string;
  problem: string;
  architecture: string;
  highlights: string[];
  metrics: { label: string; value: string }[];
}

export const SECONDARY_LABS_KM: Record<string, SecondaryLabKm> = {
  "course-of-angkor": {
    category: "គេហទំព័រអន្តរកម្ម",
    subtitle: "គេហទំព័រនិទានប្រវត្តិសាស្ត្រចក្រភពខ្មែរតាមចលនា Scroll",
    summary:
      "បទពិសោធន៍គេហទំព័រនិទានប្រវត្តិសាស្ត្រតាមចលនា Scroll ដែលរៀបរាប់ពីមរតកស្ថាបត្យកម្ម និងវប្បធម៌នៃចក្រភពអង្គរ (គ.ស. ៨០២–១៤៣១) បង្កើតដោយ Vite។",
    problem:
      "អត្ថបទប្រវត្តិសាស្ត្រធម្មតាពិបាកបង្ហាញពីទំហំស្ថាបត្យកម្ម និងលំហូរពេលវេលាលើអេក្រង់ទំនើប។",
    architecture:
      "Vite + TypeScript ស្រាល ភ្ជាប់ចលនា Scroll ជាមួយជំពូកប្រវត្តិសាស្ត្រ និងរូបភាព WebP។",
    highlights: [
      "បង្ហាញសម័យកាលអង្គរតាមលំដាប់ពេលវេលា ដោយចលនារលូន 60fps។",
      "រចនាឡើងសម្រាប់ការអានងាយស្រួលទាំងលើទូរស័ព្ទ និងកុំព្យូទ័រ។",
    ],
    metrics: [
      { label: "សម័យកាល", value: "802–1431 CE" },
      { label: "ម៉ាស៊ីន", value: "Vite Scroll" },
    ],
  },
  "education-analytics": {
    category: "វិភាគទិន្នន័យ & BI",
    subtitle: "ការវិភាគលទ្ធផលសិក្សា និងវត្តមានសិស្សដោយ SQL & Power BI",
    summary:
      "ការវិភាគទិន្នន័យអប់រំដើម្បីស្វែងរកទំនាក់ទំនងរវាងវត្តមាន ទម្លាប់សិក្សា និងលទ្ធផលប្រឡង ដោយប្រើ Python, SQL និង Power BI។",
    problem:
      "សាលារៀនត្រូវការសញ្ញាព្រមានជាមុនលើសិស្សដែលអាចធ្លាក់ចុះលទ្ធផលសិក្សា ជំនួសឱ្យការរង់ចាំរហូតដល់ចុងឆមាស។",
    architecture:
      "សម្អាត និងវិភាគទិន្នន័យដោយ SQL + Python បន្ទាប់មករៀបចំជាផ្ទាំងរបាយការណ៍ KPI និងក្រុមហានិភ័យក្នុង Power BI។",
    highlights: [
      "បង្ហាញទំនាក់ទំនងច្បាស់លាស់រវាងអត្រាអវត្តមាន និងការធ្លាក់ចុះពិន្ទុប្រឡង។",
      "បង្កើតផ្ទាំងតាមដានសម្រាប់គ្រូបង្រៀន និងអ្នកគ្រប់គ្រងសាលា។",
    ],
    metrics: [
      { label: "ឧបករណ៍", value: "SQL + Power BI" },
      { label: "គោលដៅ", value: "តាមដានសិស្ស" },
    ],
  },
  "tourism-graph-recommender": {
    category: "ក្បួនដោះស្រាយ & ក្រាហ្វ",
    subtitle: "ប្រព័ន្ធណែនាំផ្លូវទេសចរណ៍ដោយទ្រឹស្តីក្រាហ្វ",
    summary:
      "ម៉ាស៊ីនណែនាំគោលដៅទេសចរណ៍ និងផ្លូវធ្វើដំណើរឆ្លាតវៃនៅកម្ពុជា ដោយប្រើក្បួនដោះស្រាយផ្លូវខ្លីបំផុត (Dijkstra) និងរចនាសម្ព័ន្ធក្រាហ្វ។",
    problem:
      "ភ្ញៀវទេសចរដែលមានពេលវេលាកំណត់ ពិបាករៀបចំលំដាប់ទីតាំងទស្សនាឱ្យចំណេញពេល និងចម្ងាយ។",
    architecture:
      "ប្រើ Python NetworkX និងក្បួនដោះស្រាយ Dijkstra/Weighted Graph ដើម្បីគណនាលំដាប់ផ្លូវល្អបំផុតតាមចម្ងាយ និងចំណូលចិត្ត។",
    highlights: [
      "គណនាផ្លូវធ្វើដំណើរសន្សំពេលរវាងតំបន់ទេសចរណ៍សំខាន់ៗ។",
      "គាំទ្រការផ្តល់ទម្ងន់តាមប្រភេទទីតាំងវប្បធម៌ ធម្មជាតិ ឬម្ហូបអាហារ។",
    ],
    metrics: [
      { label: "ក្បួនដោះស្រាយ", value: "Graph / Dijkstra" },
      { label: "ភាសា", value: "Python" },
    ],
  },
  "school-attendance-flutter": {
    category: "កម្មវិធីទូរស័ព្ទ",
    subtitle: "កម្មវិធីកត់ត្រាវត្តមានសិស្សចល័តដោយ Flutter",
    summary:
      "កម្មវិធីទូរស័ព្ទ Flutter សម្រាប់គ្រូបង្រៀនកត់ត្រាវត្តមានសិស្សរហ័សក្នុងថ្នាក់រៀន និងសង្ខេបរបាយការណ៍ប្រចាំថ្ងៃ។",
    problem:
      "ការហៅឈ្មោះលើក្រដាសចំណាយពេលច្រើន និងងាយបាត់បង់ ឬពិបាកបូកសរុបវត្តមានប្រចាំខែ។",
    architecture:
      "កម្មវិធី Flutter + Dart ដែលមានផ្ទាំងប៉ះរហ័សសម្រាប់វត្តមាន/អវត្តមាន/យឺត និងការរក្សាទុកទិន្នន័យរចនាសម្ព័ន្ធ។",
    highlights: [
      "កត់ត្រាវត្តមានមួយថ្នាក់ក្នុងរយៈពេលខ្លីដោយចុចតែម្តងលើស្ថានភាពសិស្ស។",
      "បង្ហាញសង្ខេបវត្តមានប្រចាំថ្ងៃ និងប្រចាំសប្តាហ៍ភ្លាមៗ។",
    ],
    metrics: [
      { label: "វេទិកា", value: "Flutter / Dart" },
      { label: "ប្រភេទ", value: "Mobile Utility" },
    ],
  },
};

export interface CertificateKm {
  title: string;
  issuer: string;
  category: string;
  summary: string;
}

export const CERTIFICATES_KM: Record<string, CertificateKm> = {
  "dichi-sql": {
    title: "ការគ្រប់គ្រងមូលដ្ឋានទិន្នន័យជាមួយ SQL",
    issuer: "DICHI Academy",
    category: "ទិន្នន័យ & SQL",
    summary:
      "ការបណ្តុះបណ្តាល SQL ជាក់ស្តែង គ្របដណ្តប់លើការទាញទិន្នន័យ ការភ្ជាប់តារាងស្មុគស្មាញ (Joins) អនុគមន៍បូកសរុប និងការរៀបចំសំណុំទិន្នន័យធំៗសម្រាប់ការវិភាគ។",
  },
  "dichi-powerbi": {
    title: "ការវិភាគទិន្នន័យសម្រាប់អាជីវកម្ម៖ ជំនាញ Power BI",
    issuer: "DICHI Academy",
    category: "BI & ការវិភាគ",
    summary:
      "វគ្គខ្លីគ្របដណ្តប់លើអនុគមន៍ Excel កម្រិតខ្ពស់ ការបម្លែងទិន្នន័យ ការបង្ហាញទិន្នន័យ និងការបង្កើតផ្ទាំងរបាយការណ៍អាជីវកម្មអន្តរកម្មក្នុង Power BI។",
  },
  "adbi-ai-social-impact": {
    title: "បញ្ញាសិប្បនិម្មិតសម្រាប់ផលប៉ះពាល់សង្គម (AI for Social Impact)",
    issuer: "វិទ្យាស្ថានធនាគារអភិវឌ្ឍន៍អាស៊ី (ADBI)",
    category: "AI & ML",
    summary:
      "ការអនុវត្ត AI ប្រកបដោយការទទួលខុសត្រូវ គោលនយោបាយទិន្នន័យ និងដំណោះស្រាយបញ្ហាសង្គមក្នុងតំបន់អាស៊ី។",
  },
  "cadt-teachable-machine": {
    title: "សេចក្តីផ្តើមអំពី AI ជាមួយ Teachable Machine",
    issuer: "CADT · UNESCO · AWS (AI for Education)",
    category: "AI & ML",
    summary:
      "វិញ្ញាបនបត្រពីបណ្ឌិត្យសភាបច្ចេកវិទ្យាឌីជីថលកម្ពុជា បញ្ជាក់ពីការយល់ដឹងគោលការណ៍ AI និងការបង្កើតម៉ូដែល ML ជាក់ស្តែងជាមួយ Google Teachable Machine។",
  },
};

export interface AchievementKm {
  eyebrow: string;
  title: string;
  detail: string;
}

export const ACHIEVEMENTS_KM: Record<string, AchievementKm> = {
  "world-vocational-2026": {
    eyebrow: "ធ្នូ ២០២៦ · វិញ្ញាបនបត្រ",
    title: "2026 World Vocational College Skill",
    detail: "ការទទួលស្គាល់ និងវិញ្ញាបនបត្រប្រកួតប្រជែងជំនាញអន្តរជាតិ",
  },
  "ai-for-education-2025": {
    eyebrow: "CADT · UNESCO · AWS",
    title: "ការប្រកួតប្រជែង AI for Education",
    detail: "បណ្ឌិត្យសភាបច្ចេកវិទ្យាឌីជីថលកម្ពុជា · AI & Teachable Machine",
  },
  "open-data-ai-hackathon": {
    eyebrow: "ក្រុម CHOMNUN · HACKATHON",
    title: "Open Data × AI Venture Hackathon 1.0",
    detail: "ផ្នែកបរិស្ថាន និងធនធានធម្មជាតិ (FloodPulse AI)",
  },
  "silver-shield-comp": {
    eyebrow: "ក្រុមទី ១៥ · FLUTTER AI",
    title: "ការប្រកួតនិស្សិត SilverShield AI",
    detail: "គំរូកម្មវិធីទូរស័ព្ទ AI ការពារការឆបោកសម្រាប់មនុស្សចាស់",
  },
};

export function getLocalizedProject(project: Project, isKhmer: boolean): Project {
  if (!isKhmer) return project;
  const km = PROJECTS_KM[project.id];
  if (!km) return project;

  const localizeView = (view: Project["views"][number]) => {
    const translatedView = km.views[view.id];
    return translatedView
      ? { ...view, label: translatedView.label, caption: translatedView.caption }
      : view;
  };

  return {
    ...project,
    subtitle: km.subtitle,
    category: km.category,
    track: km.track as Project["track"],
    summary: km.summary,
    problem: km.problem,
    role: km.role ?? project.role,
    solution: km.solution ?? project.solution,
    architecture: km.architecture,
    results: km.results ?? project.results,
    limitations: km.limitations ?? project.limitations,
    whatILearned: km.whatILearned ?? project.whatILearned,
    highlights: km.highlights,
    metrics: km.metrics,
    views: [
      localizeView(project.views[0]),
      localizeView(project.views[1]),
      localizeView(project.views[2]),
    ],
    pipelineStages: km.pipelineStages ?? project.pipelineStages,
  };
}
