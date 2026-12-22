import { AccountingEquationModel } from '../../components/models/business/AccountingEquationModel';
import { EfficientFrontierModel } from '../../components/models/business/EfficientFrontierModel';
import { EoqInventoryModel } from '../../components/models/business/EoqInventoryModel';
import { TvmCompoundingModel } from '../../components/models/business/TvmCompoundingModel';
import { BUSINESS_CATALOGS } from '../business/catalogs';
import { BUSINESS_CHAPTERS, BUSINESS_PARTS } from '../business/chapters';
import {
  BUSINESS_GLOSSARY,
  BUSINESS_QUIZ,
  BUSINESS_SCHOOLS,
  BUSINESS_TIMELINE,
} from '../business/reference';
import type { DisciplineModuleContent } from '../types';

const businessModule: DisciplineModuleContent = {
  disciplineId: 'business',
  chapters: BUSINESS_CHAPTERS,
  parts: BUSINESS_PARTS,
  models: [
    { id: 'accounting-equation', label: 'Accounting Equation', chapterRef: 'Ch. 02', render: () => <AccountingEquationModel /> },
    { id: 'tvm-compounding', label: 'Time Value of Money', chapterRef: 'Ch. 04', render: () => <TvmCompoundingModel /> },
    { id: 'efficient-frontier', label: 'Efficient Frontier', chapterRef: 'Ch. 06', render: () => <EfficientFrontierModel /> },
    { id: 'eoq-inventory', label: 'EOQ Inventory', chapterRef: 'Ch. 10', render: () => <EoqInventoryModel /> },
  ],
  catalogs: BUSINESS_CATALOGS,
  timeline: BUSINESS_TIMELINE,
  schools: BUSINESS_SCHOOLS,
  glossary: BUSINESS_GLOSSARY,
  quiz: BUSINESS_QUIZ,
};

export default businessModule;
