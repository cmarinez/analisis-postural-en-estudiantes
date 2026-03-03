// Simulación del Orquestador de NotebookLM / Gemini Vision

import { DemographicsData } from "@/components/forms/DemographicsForm";
import { SymptomPerceptionData } from "@/components/forms/SymptomPerceptionForm";
import { ClinicalAssessmentData } from "@/components/forms/ClinicalAssessmentForm";

export type EvaluationPlane = "sagittal" | "frontal";

export interface FullClinicalDossier {
    activePlane: EvaluationPlane;
    demographics: DemographicsData;
    symptoms: SymptomPerceptionData;
    assessment: ClinicalAssessmentData;
}

export interface PostureAnalysisResult {
    report: string;
    horizontalDeviation: number;
    diagnosis: string;
    recommendation: string;
}

/**
 * Recibe el Dossier Completo (Demografía + Síntomas + Pre-Evaluación) para el Grounding.
 */
export async function analyzePosture(
    base64Image: string,
    dossier: FullClinicalDossier
): Promise<PostureAnalysisResult> {
    console.log(`Enviando Dossier de ${dossier.demographics.fullName || 'Paciente'} a NotebookLM...`);

    return new Promise((resolve) => {
        setTimeout(() => {
            let diagnosis = "Indeterminado";
            let report = "";
            let recommendation = "";
            let deviationPixels = 0;

            if (dossier.activePlane === "sagittal") {
                // ANÁLISIS PLANO SAGITAL Y CUELLO
                const isForward = !dossier.symptoms.reportsChinToSternum;
                deviationPixels = isForward ? 18 : 2;

                if (dossier.symptoms.reportsChinToSternum && deviationPixels <= 5) {
                    diagnosis = "Rectificación Cervical (Pívot C4/C5)";
                    report = `Paciente de ${dossier.demographics.age} años. Lóbulo y acromion alineados, pero presenta caída mentoniana. Se confirma retracción en prevertebrales.`;
                    recommendation = "Rehabilitación de movilidad pélvico-cervical.";
                } else if (deviationPixels > 5 && dossier.symptoms.occipitalDiscomfort) {
                    diagnosis = "Hiperlordosis Cervical (Cabeza Adelantada)";
                    report = `Desarrollo de Hiperlordosis exacerbado por tensión occipital (+${deviationPixels}px). Ocupación (${dossier.demographics.profession}) influye en acortamiento del semiespinoso.`;
                    recommendation = "Ejercicios de elongación axial y cadena posterior profunda.";
                } else if (deviationPixels > 5 && !dossier.symptoms.occipitalDiscomfort) {
                    diagnosis = "Desplazamiento por Escalenos";
                    report = `El síntoma plantar compensado sugiere un desplazamiento en bloque traccionado desde músculos inspiratorios.`;
                    recommendation = "Tratamiento de relajación de Escalenos y ECOM.";
                } else {
                    diagnosis = "Postura Sagital Óptima";
                    report = "Equilibrio estructural y tensil biomecánicamente tolerado.";
                    recommendation = "Continúa con buenos hábitos.";
                }
            } else if (dossier.activePlane === "frontal") {
                // ANÁLISIS PLANO FRONTAL
                const restrictionROM = typeof dossier.assessment.lateroflexionAmplitude === 'number' && dossier.assessment.lateroflexionAmplitude < 25;
                deviationPixels = 12;

                if (restrictionROM) {
                    diagnosis = "Disfunción Cervical Inferior (C3-C7)";
                    report = `Limitación en lateroflexión (${dossier.assessment.lateroflexionAmplitude}°). Compensación observable en pie ${dossier.assessment.footTypology}.`;
                    recommendation = "Descompresión fascial y articular C5-C7.";
                } else {
                    diagnosis = "Disfunción Cervical Superior (C0-C2)";
                    report = `Tensión de Trapecio Superior. Repercute en C0-C2 con rotación de narina contraria. ${dossier.demographics.dentalCaries ? 'Posible influencia descendente oclusal.' : ''}`;
                    recommendation = "Relajar Trapecio Superior homolateral y desinhibir ligamento nucal.";
                }
            }

            resolve({
                report,
                horizontalDeviation: deviationPixels,
                diagnosis,
                recommendation
            });
        }, 2500);
    });
}
