export interface ReportCardLine {
  subject: string;
  code: string;
  coefficient: number;
  note: number;
  noteCoeff: number;
  appreciation: string;
}

export interface ReportCard {
  student: string;
  matricule: string;
  classe: string;
  moyenne: number;
  periode: string;
  lines: ReportCardLine[];
  rang: number;
  mention?: string;
}
