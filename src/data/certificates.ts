export type CertificateCategory =
  | "All"
  | "Data & SQL"
  | "BI & Analytics"
  | "AI & ML";

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  year: string;
  category: Exclude<CertificateCategory, "All">;
  summary: string;
  skills: string[];
  imageSrc: string;
  pdfUrl: string;
  credentialId?: string;
  verifyUrl?: string;
}

export const CERTIFICATES: CertificateItem[] = [
  {
    id: "dichi-sql",
    title: "Database Management with SQL",
    issuer: "DICHI Academy",
    date: "17 Sep 2026",
    year: "2026",
    category: "Data & SQL",
    summary:
      "Hands-on SQL training covering data extraction, complex multi-table joins, aggregation functions, and large-dataset preparation for analysis.",
    skills: ["SQL", "Complex Joins", "Aggregations", "Data Preparation"],
    imageSrc: "/certificates/dichi-sql.webp",
    pdfUrl: "/certificates/dichi-sql.pdf",
  },
  {
    id: "dichi-powerbi",
    title: "Data Analytics for Business: Mastery of Power BI",
    issuer: "DICHI Academy",
    date: "18 Jul 2026",
    year: "2026",
    category: "BI & Analytics",
    summary:
      "Short course covering advanced Excel functions, data transformation, data visualization, and building interactive business dashboards in Power BI.",
    skills: [
      "Power BI",
      "Advanced Excel",
      "Data Transformation",
      "BI Dashboards",
    ],
    imageSrc: "/certificates/dichi-powerbi.webp",
    pdfUrl: "/certificates/dichi-powerbi.pdf",
  },
  {
    id: "adbi-ai-social-impact",
    title: "Artificial Intelligence (AI) for Social Impact",
    issuer: "Asian Development Bank Institute (ADBI)",
    date: "7 May 2026",
    year: "2026",
    category: "AI & ML",
    summary:
      "ADBI E-Learning certification on applying artificial intelligence responsibly to address social and economic development challenges.",
    skills: ["Responsible AI", "AI Policy", "Social Impact"],
    imageSrc: "/certificates/adbi-ai-social-impact.webp",
    pdfUrl: "/certificates/adbi-ai-social-impact.pdf",
    credentialId: "175252-177-814-2959",
    verifyUrl:
      "https://elearning-adbi.org/certificate-verifier/?&code=175252-177-814-2959",
  },
  {
    id: "cadt-teachable-machine",
    title: "Introduction to AI with Teachable Machine",
    issuer: "CADT · UNESCO · AWS (AI for Education)",
    date: "24 Nov 2025",
    year: "2025",
    category: "AI & ML",
    summary:
      "Cambodia Academy of Digital Technology certification recognizing core AI concepts and building functional ML models with Google Teachable Machine.",
    skills: ["Core AI", "Teachable Machine", "ML Prototyping"],
    imageSrc: "/certificates/cadt-teachable-machine.webp",
    pdfUrl: "/certificates/cadt-teachable-machine.pdf",
  },
];
